package strings

import (
	"testing"
	"time"
)

func TestHumanizeDuration(t *testing.T) {
	tests := []struct {
		Duration  interface{}
		Humanized string
	}{
		{5 * time.Nanosecond, "5ns"},
		{5 * time.Millisecond, "5ms"},
		{5 * time.Second, "5s"},
		{(5 * time.Second).Nanoseconds(), "5s"},
		{75 * time.Second, "1m15s"},
		{121 * time.Second, "2m1s"},
		{431 * time.Second, "7m11s"},
		{65 * time.Minute, "1h5m"},
		{125 * time.Minute, "2h5m"},
		{23 * time.Hour, "23h"},
		{32 * time.Hour, "1d8h"},
		{49 * time.Hour, "2d1h"},
		{320 * time.Hour, "1w6d8h"},
		{3200 * time.Hour, "19w0d8h"},
		// Only a component whose whole value is zero is dropped, never a trailing digit.
		{0 * time.Second, "0s"},
		{10 * time.Second, "10s"},
		{20 * time.Minute, "20m"},
		{90 * time.Minute, "1h30m"},
		{2*time.Hour + 30*time.Minute + 15*time.Second, "2h30m15s"},
		{3*time.Hour + 5*time.Second, "3h5s"},
		{50 * time.Hour, "2d2h"},
		{30*time.Hour + 10*time.Minute, "1d6h10m"},
		// A template number is an int.
		{90, "90ns"},
		{int((90 * time.Second).Nanoseconds()), "1m30s"},
	}

	for _, tc := range tests {
		if HumanDuration(tc.Duration) != tc.Humanized {
			t.Errorf("Failed for test case %v != %v", tc, HumanDuration(tc.Duration))
		}
	}
}
