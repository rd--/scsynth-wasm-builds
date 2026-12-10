_declareTrait_2("@Time", "Time");
_declareMethodList_3(["@Time"], "Time", [[
  ["inCentiseconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblNlY29uZHMgKiAxMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inSeconds_1(_self), 10n);
  }, ["self"]),
], [
  ["inDays"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhvdXJzIC8gMjQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inHours_1(_self), 24n);
  }, ["self"]),
], [
  ["inHours"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbk1pbnV0ZXMgLyA2MAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inMinutes_1(_self), 60n);
  }, ["self"]),
], [
  ["inJulianYears"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkRheXMgLyAzNjUuMjUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inDays_1(_self), 365.25);
  }, ["self"]),
], [
  ["inMilliseconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblNlY29uZHMgKiAxMDAwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inSeconds_1(_self), 1000n);
  }, ["self"]),
], [
  ["inMinutes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblNlY29uZHMgLyA2MAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inSeconds_1(_self), 60n);
  }, ["self"]),
], [
  ["inSeconds", "timeInSeconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2luU2Vjb25kcycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "inSeconds");
  }, ["self"]),
], [
  ["inWeeks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkRheXMgLyA3Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inDays_1(_self), 7n);
  }, ["self"]),
], [
  ["timeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlY29uZHMgPSBzZWxmLmluU2Vjb25kczsKCQkoCgkJCXNlY29uZHMgPj0gMCAmIHsKCQkJCXNlY29uZHMgPCAoMjQgKiA2MCAqIDYwKQoJCQl9CgkJKS5pZiB7CgkJCWxldCBbaCwgbSwgc10gPSBzZWNvbmRzLm1peGVkUmFkaXhFbmNvZGUoWzYwIDYwXSk7CgkJCSclOiU6JS4lJy5mb3JtYXQoWwoJCQkJaC5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoWzJdLCAnMCcpLAoJCQkJbS5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoWzJdLCAnMCcpLAoJCQkJcy50cnVuY2F0ZS5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoWzJdLCAnMCcpLAoJCQkJKHMuZnJhY3Rpb25hbFBhcnQgKiAxMDAwKS5yb3VuZC5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoWzNdLCAnMCcpCgkJCV0pCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3RpbWVTdHJpbmc6IGludmFsaWQgdGltZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _seconds = _inSeconds_1(_self);
    return _if_3(
      _ampersand_2(
        _greaterThanSignEqualsSign_2(_seconds, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(
            _seconds,
            _asterisk_2(_asterisk_2(24n, 60n), 60n),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(
          _mixedRadixEncode_2(_seconds, [60n, 60n]),
          3n,
        );
        let _h = _at_2(__SplVar1, 1n);
        let _m = _at_2(__SplVar1, 2n);
        let _s = _at_2(__SplVar1, 3n);
        return _format_2("%:%:%.%", [
          _padLeft_3(_integerString_1(_h), [2n], "0"),
          _padLeft_3(_integerString_1(_m), [2n], "0"),
          _padLeft_3(_integerString_1(_truncate_1(_s)), [2n], "0"),
          _padLeft_3(
            _integerString_1(
              _round_1(_asterisk_2(_fractionalPart_1(_s), 1000n)),
            ),
            [3n],
            "0",
          ),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "timeString: invalid time");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Time", [[
  ["Time"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJUXVhbnRpdHkoc2VsZiwgJ3NlY29uZCcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _Quantity_2(_self, "second");
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Time", [[
  ["isTimeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ1swLTldWzAtOV06WzAtOV1bMC05XTpbMC05XVswLTldKC5bMC05XSspP1o/JCcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?Z?$",
    );
  }, ["self"]),
], [
  ["parseTime"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzVGltZVN0cmluZy5pZiB7CgkJCWxldCBbaCwgbSwgc10gPSBzZWxmLnNwbGl0T24oJzonKTsKCQkJaCA6PSBoLnBhcnNlRGVjaW1hbEludGVnZXI7CgkJCW0gOj0gbS5wYXJzZURlY2ltYWxJbnRlZ2VyOwoJCQlzIDo9IHMucGFyc2VGbG9hdDsKCQkJKAoJCQkJaCA8IDI0TCB8IHsKCQkJCQltIDwgNjBMIHwgewoJCQkJCQlzIDwgNjBMCgkJCQkJfQoJCQkJfQoJCQkpLmlmIHsKCQkJCVRpbWUoKGggKiA2MC4wICogNjAuMCkgKyAobSAqIDYwLjApICsgcykKCQkJfSB7CgkJCQllbHNlQ2xhdXNlKCkKCQkJfQoJCX0gewoJCQllbHNlQ2xhdXNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isTimeString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_splitOn_2(_self, ":"), 3n);
        let _h = _at_2(__SplVar2, 1n);
        let _m = _at_2(__SplVar2, 2n);
        let _s = _at_2(__SplVar2, 3n);
        _h = _parseDecimalInteger_1(_h);
        _m = _parseDecimalInteger_1(_m);
        _s = _parseFloat_1(_s);
        return _if_3(
          _verticalLine_2(
            _lessThanSign_2(_h, 24n),
            sl.annotateFunction(function () {
              /* Statements */
              return _verticalLine_2(
                _lessThanSign_2(_m, 60n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_s, 60n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _Time_1(
              _plusSign_2(
                _plusSign_2(
                  _asterisk_2(_asterisk_2(_h, 60.0), 60.0),
                  _asterisk_2(_m, 60.0),
                ),
                _s,
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZVRpbWUgewoJCQlzZWxmLmVycm9yKCdwYXJzZVRpbWU6IGludmFsaWQgaW5wdXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseTime_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseTime: invalid input");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Time", [[
  ["anomalisticMonths"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyNy41NTQ1NTEpLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.554551));
  }, ["self"]),
], [
  ["anomalisticYears"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAzNjUuMjU5NjM2KS5kYXlzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.259636));
  }, ["self"]),
], [
  ["centiseconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxMC4wKS5taWxsaXNlY29uZHMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _milliseconds_1(_asterisk_2(_self, 10.0));
  }, ["self"]),
], [
  ["days"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyNC4wKS5ob3VycwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hours_1(_asterisk_2(_self, 24.0));
  }, ["self"]),
], [
  ["hours"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA2MC4wKS5taW51dGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minutes_1(_asterisk_2(_self, 60.0));
  }, ["self"]),
], [
  ["julianYears"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAzNjUuMjUpLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.25));
  }, ["self"]),
], [
  ["milliseconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyAxMDAwLjApLnNlY29uZHMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_solidus_2(_self, 1000.0));
  }, ["self"]),
], [
  ["minutes"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA2MC4wKS5zZWNvbmRzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 60.0));
  }, ["self"]),
], [
  ["siderealDays"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA4NjE2NC4wOTA1KS5zZWNvbmRzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seconds_1(_asterisk_2(_self, 86164.0905));
  }, ["self"]),
], [
  ["siderealMonths"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyNy4zMjE2NjEpLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321661));
  }, ["self"]),
], [
  ["siderealYears"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAzNjUuMjU2MzYzMDA0KS5kYXlzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.256363004));
  }, ["self"]),
], [
  ["solarMonths"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyNy4zMjE1ODIpLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 27.321582));
  }, ["self"]),
], [
  ["solarYears"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAzNjUuMjQyMTkpLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 365.24219));
  }, ["self"]),
], [
  ["synodicMonths"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAyOS41MzA1OSkuZGF5cwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 29.53059));
  }, ["self"]),
], [
  ["weeks"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA3LjApLmRheXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _days_1(_asterisk_2(_self, 7.0));
  }, ["self"]),
]]);
