// Command check-limits compares agreed numeric bounds with observations.
package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"math/big"
	"os"
	"strconv"
	"strings"
	"unicode/utf8"
)

type field struct {
	name  string
	value any
}
type object []field

// Decode objects as ordered fields so duplicate keys are rejected and errors
// follow the order of the supplied limits. Numbers retain their literal text.
func decode(dec *json.Decoder) (any, error) {
	token, err := dec.Token()
	if err != nil {
		return nil, err
	}
	switch token {
	case json.Delim('{'):
		fields := object{}
		seen := map[string]bool{}
		for dec.More() {
			key, err := dec.Token()
			if err != nil {
				return nil, err
			}
			name := key.(string)
			if seen[name] {
				return nil, fmt.Errorf("duplicate field")
			}
			seen[name] = true
			value, err := decode(dec)
			if err != nil {
				return nil, err
			}
			fields = append(fields, field{name, value})
		}
		_, err = dec.Token()
		return fields, err
	case json.Delim('['):
		for dec.More() {
			if _, err := decode(dec); err != nil {
				return nil, err
			}
		}
		_, err := dec.Token()
		return []any{}, err
	}
	return token, nil
}

// Reject unpaired UTF-16 escapes before the JSON decoder can replace distinct
// metric names with the same replacement character.
func validSurrogates(data []byte) bool {
	for i := 0; i+1 < len(data); i++ {
		if data[i] != '\\' {
			continue
		}
		if data[i+1] != 'u' {
			i++ // An escaped backslash is literal, including before the letter u.
			continue
		}
		if len(data)-i < 6 {
			return false
		}
		unit, err := strconv.ParseUint(string(data[i+2:i+6]), 16, 16)
		if err != nil || (unit >= 0xdc00 && unit <= 0xdfff) {
			return false
		}
		if unit >= 0xd800 && unit <= 0xdbff {
			if len(data)-i < 12 || string(data[i+6:i+8]) != "\\u" {
				return false
			}
			low, err := strconv.ParseUint(string(data[i+8:i+12]), 16, 16)
			if err != nil || low < 0xdc00 || low > 0xdfff {
				return false
			}
			i += 6
		}
		i += 5
	}
	return true
}

func readJSON(path string) (any, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	if !utf8.Valid(data) {
		return nil, fmt.Errorf("invalid UTF-8")
	}
	if !validSurrogates(data) {
		return nil, fmt.Errorf("invalid Unicode escape")
	}
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.UseNumber()
	value, err := decode(dec)
	if err != nil {
		return nil, err
	}
	if _, err := dec.Token(); !errors.Is(err, io.EOF) {
		return nil, fmt.Errorf("unexpected content after JSON value")
	}
	return value, nil
}

type decimal struct {
	digits string
	order  *big.Int
	sign   int
}

// Compare decimal orders and significant digits without expanding an exponent
// or rounding through float64. JSON has already validated the literal syntax.
func parseDecimal(raw string) decimal {
	sign := 1
	if strings.HasPrefix(raw, "-") {
		sign, raw = -1, raw[1:]
	}
	mantissa, exponent, _ := strings.Cut(strings.ToLower(raw), "e")
	whole, fraction, _ := strings.Cut(mantissa, ".")
	allDigits := whole + fraction
	digits := strings.TrimLeft(allDigits, "0")
	if digits == "" {
		return decimal{}
	}
	order := new(big.Int)
	if exponent != "" {
		order.SetString(exponent, 10)
	}
	order.Add(order, big.NewInt(int64(len(whole)-len(allDigits)+len(digits))))
	return decimal{strings.TrimRight(digits, "0"), order, sign}
}

func (a decimal) magnitude(b decimal) int {
	if a.sign == 0 || b.sign == 0 {
		switch {
		case a.sign == b.sign:
			return 0
		case a.sign == 0:
			return -1
		default:
			return 1
		}
	}
	if order := a.order.Cmp(b.order); order != 0 {
		return order
	}
	return strings.Compare(a.digits, b.digits)
}

func (a decimal) compare(b decimal) int {
	if a.sign != b.sign {
		return a.sign - b.sign
	}
	return a.sign * a.magnitude(b)
}

var maxMagnitude = parseDecimal(big.NewFloat(math.MaxFloat64).Text('f', 0))

func number(value any) (decimal, json.Number, error) {
	raw, ok := value.(json.Number)
	if !ok {
		return decimal{}, "", fmt.Errorf("expected a finite number")
	}
	result := parseDecimal(string(raw))
	if result.magnitude(maxMagnitude) > 0 {
		return decimal{}, "", fmt.Errorf("number exceeds supported magnitude")
	}
	return result, raw, nil
}

func compare(limitsValue, reportValue any) ([]string, error) {
	limits, ok := limitsValue.(object)
	report, reportOK := reportValue.(object)
	if !ok || len(limits) == 0 || !reportOK {
		return nil, fmt.Errorf("expected two nonempty objects")
	}
	measurements := make(map[string]any, len(report))
	for _, item := range report {
		measurements[item.name] = item.value
	}
	if len(limits) != len(measurements) {
		return nil, fmt.Errorf("measurement names must match exactly")
	}
	for _, item := range limits {
		if _, ok := measurements[item.name]; !ok {
			return nil, fmt.Errorf("measurement names must match exactly")
		}
	}
	var breaches []string
	for _, item := range limits {
		rule, ok := item.value.(object)
		if !ok || len(rule) != 1 || strings.TrimSpace(item.name) == "" {
			return nil, fmt.Errorf("provide one bound per named measurement")
		}
		direction := rule[0].name
		if direction != "min" && direction != "max" {
			return nil, fmt.Errorf("use min or max")
		}
		value, observed, err := number(measurements[item.name])
		if err != nil {
			return nil, err
		}
		bound, limit, err := number(rule[0].value)
		if err != nil {
			return nil, err
		}
		relation := value.compare(bound)
		if (direction == "min" && relation < 0) || (direction == "max" && relation > 0) {
			breaches = append(breaches, fmt.Sprintf("%s observed %s, required %s %s", strconv.Quote(item.name), observed, direction, limit))
		}
	}
	return breaches, nil
}

func run(args []string) int {
	if len(args) == 1 && (args[0] == "-h" || args[0] == "--help") {
		fmt.Println("usage: check-limits LIMITS REPORT")
		return 0
	}
	if len(args) != 2 {
		fmt.Fprintln(os.Stderr, "usage: check-limits LIMITS REPORT")
		return 2
	}
	limits, err := readJSON(args[0])
	if err != nil {
		fmt.Fprintln(os.Stderr, "invalid input —", err)
		return 2
	}
	report, err := readJSON(args[1])
	if err != nil {
		fmt.Fprintln(os.Stderr, "invalid input —", err)
		return 2
	}
	breaches, err := compare(limits, report)
	if err != nil {
		fmt.Fprintln(os.Stderr, "invalid input —", err)
		return 2
	}
	for _, breach := range breaches {
		fmt.Fprintln(os.Stderr, breach)
	}
	if len(breaches) != 0 {
		return 1
	}
	return 0
}

func main() {
	os.Exit(run(os.Args[1:]))
}
