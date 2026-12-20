_declareType_6(
  "Date",
  true,
  "Date",
  ["@Object", "@Store", "@Equal", "@Compare"],
  [],
  null,
);
_declareMethodList_3(["Date"], "Date", [[
  ["Date"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["DateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZUFuZFRpbWUoc2VsZi5hYnNvbHV0ZVRpbWUpCgl9",
  function (_self) {
    return _DateAndTime_1(_absoluteTime_1(_self));
  },
], [
  ["Time"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZShzZWxmLmFic29sdXRlVGltZSkKCX0=",
  function (_self) {
    return _Time_1(_absoluteTime_1(_self));
  },
], [
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZVN0YW1wKHNlbGYuYWJzb2x1dGVUaW1lKQoJfQ==",
  function (_self) {
    return _TimeStamp_1(_absoluteTime_1(_self));
  },
], [
  ["absoluteTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogRGF0ZSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmdldFRpbWUoKSAvIDEwMDAuMDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.getTime() / 1000.0;
  },
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIsCgkJCXNlbGYubW9udGgsCgkJCXNlbGYuZGF5T2ZNb250aAoJCV0KCX0=",
  function (_self) {
    return [_year_1(_self), _month_1(_self), _dayOfMonth_1(_self)];
  },
], [
  ["dateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIuY29uY2lzZVByaW50U3RyaW5nLAoJCQlzZWxmLm1vbnRoLmNvbmNpc2VQcmludFN0cmluZy5wYWRMZWZ0KFsyTF0sICcwJyksCgkJCXNlbGYuZGF5T2ZNb250aC5jb25jaXNlUHJpbnRTdHJpbmcucGFkTGVmdChbMkxdLCAnMCcpCgkJXS5zdHJpbmdKb2luKCctJykKCX0=",
  function (_self) {
    return _stringJoin_2([
      _concisePrintString_1(_year_1(_self)),
      _padLeft_3(_concisePrintString_1(_month_1(_self)), [2n], "0"),
      _padLeft_3(_concisePrintString_1(_dayOfMonth_1(_self)), [2n], "0"),
    ], "-");
  },
], [
  ["dayOfMonth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERhdGUpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEuZ2V0VVRDRGF0ZSgpKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.getUTCDate());
  },
], [
  ["dayOfWeek"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERhdGUpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEuZ2V0VVRDRGF5KCkgKyAxLjApOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.getUTCDay() + 1.0);
  },
], [
  ["dayOfYear"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHkgPSBzZWxmLnllYXI7CgkJbGV0IG0gPSBzZWxmLm1vbnRoOwoJCWxldCBkID0gc2VsZi5kYXlPZk1vbnRoOwoJCWxldCB0MSA9IERhdGUoeSwgbSwgZCkuYWJzb2x1dGVUaW1lOwoJCWxldCB0MiA9IERhdGUoeSwgMSwgMSkuYWJzb2x1dGVUaW1lOwoJCSh0MSAtIHQyKSAvICgyNCAqIDYwICogNjApICsgMQoJfQ==",
  function (_self) {
    let _y = _year_1(_self);
    let _m = _month_1(_self);
    let _d = _dayOfMonth_1(_self);
    let _t1 = _absoluteTime_1(_Date_3(_y, _m, _d));
    let _t2 = _absoluteTime_1(_Date_3(_y, 1n, 1n));
    return _plusSign_2(
      _solidus_2(
        _hyphenMinus_2(_t1, _t2),
        _asterisk_2(_asterisk_2(24n, 60n), 60n),
      ),
      1n,
    );
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0RhdGUgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmFic29sdXRlVGltZSwgYW5PYmplY3QuYWJzb2x1dGVUaW1lKQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isDate_1(_anObject), function () {
      return _aFunction_2(_absoluteTime_1(_self), _absoluteTime_1(_anObject));
    });
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "aDate"],
  "eyA6c2VsZiA6YURhdGUgfAoJCWlzTGVzc09uKHNlbGYsIGFEYXRlLCBhYnNvbHV0ZVRpbWUvMSkKCX0=",
  function (_self, _aDate) {
    return _isLessOn_3(_self, _aDate, _absoluteTime_1);
  },
], [
  ["julianDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qdWxpYW5EYXkuanVsaWFuRGF5VG9KdWxpYW4KCX0=",
  function (_self) {
    return _julianDayToJulian_1(_julianDay_1(_self));
  },
], [
  ["julianDay"],
  ["self"],
  "eyA6c2VsZiB8CgkJZ3JlZ29yaWFuVG9KdWxpYW5EYXkoCgkJCXNlbGYueWVhciwKCQkJc2VsZi5tb250aCwKCQkJc2VsZi5kYXlPZk1vbnRoCgkJKQoJfQ==",
  function (_self) {
    return _gregorianToJulianDay_3(
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
    );
  },
], [
  ["month"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERhdGUpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEuZ2V0VVRDTW9udGgoKSArIDEuMCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.getUTCMonth() + 1.0);
  },
], [
  ["ordinalDateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIuY29uY2lzZVByaW50U3RyaW5nLAoJCQlzZWxmLmRheU9mWWVhci5jb25jaXNlUHJpbnRTdHJpbmcucGFkTGVmdChbM10sICcwJykKCQldLnN0cmluZ0pvaW4oJy0nKQoJfQ==",
  function (_self) {
    return _stringJoin_2([
      _concisePrintString_1(_year_1(_self)),
      _padLeft_3(_concisePrintString_1(_dayOfYear_1(_self)), [3n], "0"),
    ], "-");
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0RhdGUoJSwgJSwgJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi55ZWFyLAoJCQkJc2VsZi5tb250aCwKCQkJCXNlbGYuZGF5T2ZNb250aAoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("Date(%, %, %)", [
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
    ]);
  },
], [
  ["year"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERhdGUpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEuZ2V0VVRDRnVsbFllYXIoKSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.getUTCFullYear());
  },
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Date", [[
  ["Date", "absoluteTimeToDate"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJc2VsZi51bmNoZWNrZWREYXRlCgl9",
  function (_self) {
    _self = _Float_1(_self);
    return _uncheckedDate_1(_self);
  },
], [
  ["Date"],
  ["year", "month", "dayOfMonth"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggfAoJCURhdGUoCgkJCVt5ZWFyLCBtb250aCwgZGF5T2ZNb250aF0KCQkpCgl9",
  function (_year, _month, _dayOfMonth) {
    return _Date_1([_year, _month, _dayOfMonth]);
  },
], [
  ["JulianDate"],
  ["year", "month", "day"],
  "eyA6eWVhciA6bW9udGggOmRheSB8CgkJanVsaWFuVG9KdWxpYW5EYXkoCgkJCXllYXIsCgkJCW1vbnRoLAoJCQlkYXkKCQkpLmZyb21KdWxpYW5EYXkKCX0=",
  function (_year, _month, _day) {
    return _fromJulianDay_1(_julianToJulianDay_3(_year, _month, _day));
  },
], [
  ["fromJulianDay"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt5ZWFyLCBtb250aCwgZGF5XSA9IHNlbGYuanVsaWFuRGF5VG9HcmVnb3JpYW47CgkJRGF0ZSh5ZWFyLCBtb250aCwgZGF5LmNlaWxpbmcpCgl9",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_julianDayToGregorian_1(_self), 3n);
    let _year = _at_2(__SplVar1, 1n);
    let _month = _at_2(__SplVar1, 2n);
    let _day = _at_2(__SplVar1, 3n);
    return _Date_3(_year, _month, _ceiling_1(_day));
  },
]]);
_declareMethodList_3(["Float"], "Date", [[
  ["uncheckedDate"],
  ["secondsFromEpoch"],
  "eyA6c2Vjb25kc0Zyb21FcG9jaCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBEYXRlICovCgkJY29uc3QgcDEgPSBfc2Vjb25kc0Zyb21FcG9jaDsKCQlyZXR1cm4gbmV3IERhdGUocDEgKiAxMDAwLjApOwoJCT4KCX0=",
  function (_secondsFromEpoch) {
    const p1 = _secondsFromEpoch;
    return new Date(p1 * 1000.0);
  },
], [
  ["uncheckedDate"],
  ["year", "month", "dayOfMonth"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggfAoJCTxwcmltaXRpdmU6CS8qIChGbG9hdCwgRmxvYXQsIEZsb2F0KSAtPiBEYXRlICovCgkJY29uc3QgcDEgPSBfeWVhcjsKCQljb25zdCBwMiA9IF9tb250aDsKCQljb25zdCBwMyA9IF9kYXlPZk1vbnRoOwoJCWNvbnN0IHIgPSBuZXcgRGF0ZSgKCQkJRGF0ZS5VVEMoCgkJCQlOdW1iZXIocDEpLAoJCQkJTnVtYmVyKHAyKSAtIDEuMCwKCQkJCU51bWJlcihwMyksCgkJCQkwLjAsCgkJCQkwLjAsCgkJCQkwLjAsCgkJCQkwLjAKCQkJKQoJCSk7CgkJci5zZXRGdWxsWWVhcihOdW1iZXIocDEpKTsKCQlyZXR1cm4gcjsKCQk+Cgl9",
  function (_year, _month, _dayOfMonth) {
    const p1 = _year;
    const p2 = _month;
    const p3 = _dayOfMonth;
    const r = new Date(
      Date.UTC(
        Number(p1),
        Number(p2) - 1.0,
        Number(p3),
        0.0,
        0.0,
        0.0,
        0.0,
      ),
    );
    r.setFullYear(Number(p1));
    return r;
  },
]]);
_declareMethodList_3(["List"], "Date", [[
  ["Date", "listToDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCBGbG9hdFZlY3RvciB8CgkJCWxldCBbeWVhciwgbW9udGgsIGRheU9mTW9udGhdID0gZWFjaDsKCQkJdW5jaGVja2VkRGF0ZSh5ZWFyLCBtb250aCwgZGF5T2ZNb250aCkKCQl9Cgl9",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      _each = _FloatVector_1(_each);
      let __SplVar2 = _assertIsOfSize_2(_each, 3n);
      let _year = _at_2(__SplVar2, 1n);
      let _month = _at_2(__SplVar2, 2n);
      let _dayOfMonth = _at_2(__SplVar2, 3n);
      return _uncheckedDate_3(_year, _month, _dayOfMonth);
    });
  },
]]);
_declareMethodList_3(["String"], "Date", [[
  ["isDateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05XVswLTldWzAtOV1bMC05XS1bMC05XVswLTldLVswLTldWzAtOV0kJykKCX0=",
  function (_self) {
    return _matchesRegularExpression_2(
      _self,
      "^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$",
    );
  },
], [
  ["parseDate"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQkoCgkJCXNlbGYuc2l6ZSA9IDEwTCAmIHsKCQkJCXNlbGYuaXNEYXRlU3RyaW5nCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZURhdGUKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(
      _ampersand_2(_equalsSign_2(_size_1(_self), 10n), function () {
        return _isDateString_1(_self);
      }),
      function () {
        return _uncheckedParseDate_1(_self);
      },
      function () {
        return _elseClause_0();
      },
    );
  },
], [
  ["parseDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURhdGUgewoJCQlzZWxmLmVycm9yKCdwYXJzZURhdGU6IGludmFsaWQgc2l6ZScpCgkJfQoJfQ==",
  function (_self) {
    return _parseDate_2(_self, function () {
      return _error_2(_self, "parseDate: invalid size");
    });
  },
], [
  ["uncheckedParseDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gRGF0ZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIG5ldyBEYXRlKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Date(p1);
  },
]]);
_declareMethodList_3(["System"], "Date", [[
  ["currentDate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtKSAtPiBEYXRlICovCgkJcmV0dXJuIG5ldyBEYXRlKCk7CgkJPgoJfQ==",
  function (_unused) {
    return new Date();
  },
]]);
_declareMethodList_3(["Float", "Integer"], "Date", [[
  ["gregorianToJulianDay"],
  ["year", "month", "day"],
  "eyA6eWVhciBGbG9hdCA6bW9udGggRmxvYXQgOmRheSBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCWxldCBncmVnb3JpYW5FcG9jaCA9IDFfNzIxXzQyNS41OwoJCSgKCQkJKGdyZWdvcmlhbkVwb2NoIC0gMS4wKQoJCQkrCgkJCSgzNjUuMCAqICh5ZWFyIC0gMS4wKSkKCQkJKwoJCQlmbG9vcigoeWVhciAtIDEuMCkgLyA0LjApCgkJCSsKCQkJKDAuMCAtIGZsb29yKCh5ZWFyIC0gMS4wKSAvIDEwMC4wKSkKCQkJKwoJCQlmbG9vcigoeWVhciAtIDEuMCkgLyA0MDAuMCkKCQkJKwoJCQlmbG9vcigKCQkJCSgoKDM2Ny4wICogbW9udGgpIC0gMzYyLjApIC8gMTIuMCkKCQkJCSsKCQkJCShtb250aCA8PSAyLjApLmlmIHsKCQkJCQkwLjAKCQkJCX0gewoJCQkJCXllYXIuaXNHcmVnb3JpYW5MZWFwWWVhci5pZiB7IC0xLjAgfSB7IC0yLjAgfQoJCQkJfQoJCQkJKwoJCQkJZGF5CgkJCSkKCQkpLmNlaWxpbmcKCX0=",
  function (_year, _month, _day) {
    _year = _Float_1(_year);
    _month = _Float_1(_month);
    _day = _Float_1(_day);
    let _gregorianEpoch = 1721425.5;
    return _ceiling_1(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(
              _plusSign_2(
                _hyphenMinus_2(_gregorianEpoch, 1.0),
                _asterisk_2(365.0, _hyphenMinus_2(_year, 1.0)),
              ),
              _floor_1(_solidus_2(_hyphenMinus_2(_year, 1.0), 4.0)),
            ),
            _hyphenMinus_2(
              0.0,
              _floor_1(_solidus_2(_hyphenMinus_2(_year, 1.0), 100.0)),
            ),
          ),
          _floor_1(_solidus_2(_hyphenMinus_2(_year, 1.0), 400.0)),
        ),
        _floor_1(
          _plusSign_2(
            _plusSign_2(
              _solidus_2(
                _hyphenMinus_2(_asterisk_2(367.0, _month), 362.0),
                12.0,
              ),
              _if_3(_lessThanSignEqualsSign_2(_month, 2.0), function () {
                return 0.0;
              }, function () {
                return _if_3(_isGregorianLeapYear_1(_year), function () {
                  return -1.0;
                }, function () {
                  return -2.0;
                });
              }),
            ),
            _day,
          ),
        ),
      ),
    );
  },
], [
  ["isGregorianLeapYear"],
  ["year"],
  "eyA6eWVhciBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCSh5ZWFyICUgNC4wID0gMC4wKSAmIHsKCQkJKAoJCQkJKHllYXIgJSAxMDAuMCA9IDAuMCkgJiB7CgkJCQkJeWVhciAlIDQwMC4wICE9IDAuMAoJCQkJfQoJCQkpLm5vdAoJCX0KCX0=",
  function (_year) {
    _year = _Float_1(_year);
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_year, 4.0), 0.0),
      function () {
        return _not_1(
          _ampersand_2(
            _equalsSign_2(_percentSign_2(_year, 100.0), 0.0),
            function () {
              return _exclamationMarkEqualsSign_2(
                _percentSign_2(_year, 400.0),
                0.0,
              );
            },
          ),
        );
      },
    );
  },
]]);
_declareMethodList_3(["Integer"], "Date", [[
  ["julianDayToGregorian"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkSnVsaWFuRGF5VG9HcmVnb3JpYW4oc2VsZikucm91bmQKCX0=",
  function (_self) {
    _self = _Float_1(_self);
    return _round_1(_uncheckedJulianDayToGregorian_1(_self));
  },
], [
  ["julianDayToJulian"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkSnVsaWFuRGF5VG9KdWxpYW4oc2VsZikKCX0=",
  function (_self) {
    _self = _Float_1(_self);
    return _uncheckedJulianDayToJulian_1(_self);
  },
], [
  ["julianToJulianDay"],
  ["year", "month", "day"],
  "eyA6eWVhciBGbG9hdCA6bW9udGggRmxvYXQgOmRheSBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCShtb250aCA8PSAyLjApLmlmVHJ1ZSB7CgkJCXllYXIgOj0geWVhciAtIDEuMDsKCQkJbW9udGggOj0gbW9udGggKyAxMi4wCgkJfTsKCQkoCgkJCSgKCQkJCWZsb29yKCgzNjUuMjUgKiAoeWVhciArIDQ3MTYuMCkpKQoJCQkJKwoJCQkJZmxvb3IoKDMwLjYwMDEgKiAobW9udGggKyAxLjApKSkKCQkJCSsKCQkJCWRheQoJCQkpCgkJCS0KCQkJMTUyNC41CgkJKS5jZWlsaW5nCgl9",
  function (_year, _month, _day) {
    _year = _Float_1(_year);
    _month = _Float_1(_month);
    _day = _Float_1(_day);
    _ifTrue_2(_lessThanSignEqualsSign_2(_month, 2.0), function () {
      _year = _hyphenMinus_2(_year, 1.0);
      return _month = _plusSign_2(_month, 12.0);
    });
    return _ceiling_1(
      _hyphenMinus_2(
        _plusSign_2(
          _plusSign_2(
            _floor_1(_asterisk_2(365.25, _plusSign_2(_year, 4716.0))),
            _floor_1(_asterisk_2(30.6001, _plusSign_2(_month, 1.0))),
          ),
          _day,
        ),
        1524.5,
      ),
    );
  },
]]);
_declareMethodList_3(["Float"], "Date", [[
  ["uncheckedJulianDayToGregorian"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQlsZXQgamQgPSBwMTsKCQlmdW5jdGlvbiBtb2QoYSwgYikgewoJCQlyZXR1cm4gYSAtIChiICogTWF0aC5mbG9vcihhIC8gYikpOwoJCX0KCQlsZXQgd2pkID0gTWF0aC5mbG9vcihqZCAtIDAuNSkgKyAwLjU7CgkJbGV0IGdyZWdvcmlhbkVwb2NoID0gMTcyMTQyNS41OwoJCWxldCBkZXBvY2ggPSB3amQgLSBncmVnb3JpYW5FcG9jaDsKCQlsZXQgcXVhZHJpY2VudCA9IE1hdGguZmxvb3IoZGVwb2NoIC8gMTQ2MDk3LjApOwoJCWxldCBkcWMgPSBtb2QoZGVwb2NoLCAxNDYwOTcuMCk7CgkJbGV0IGNlbnQgPSBNYXRoLmZsb29yKGRxYyAvIDM2NTI0LjApOwoJCWxldCBkY2VudCA9IG1vZChkcWMsIDM2NTI0LjApOwoJCWxldCBxdWFkID0gTWF0aC5mbG9vcihkY2VudCAvIDE0NjEuMCk7CgkJbGV0IGRxdWFkID0gbW9kKGRjZW50LCAxNDYxLjApOwoJCWxldCB5aW5kZXggPSBNYXRoLmZsb29yKGRxdWFkIC8gMzY1LjApOwoJCWxldCB5ZWFyID0gKHF1YWRyaWNlbnQgKiA0MDAuMCkgKyAoY2VudCAqIDEwMC4wKSArIChxdWFkICogNC4wKSArIHlpbmRleDsKCQlpZiAoISgoY2VudCA9PSA0LjApIHx8ICh5aW5kZXggPT0gNC4wKSkpIHsKCQkJeWVhcisrOwoJCX0KCQlsZXQgeWVhcmRheSA9IHdqZCAtIE51bWJlcihfZ3JlZ29yaWFuVG9KdWxpYW5EYXlfMyh5ZWFyLCAxLjAsIDEuMCkpOwoJCWxldCBsZWFwYWRqID0gKAoJCQkod2pkIDwgTnVtYmVyKF9ncmVnb3JpYW5Ub0p1bGlhbkRheV8zKHllYXIsIDMuMCwgMS4wKSkpCgkJCT8gMC4wCgkJCTogKF9pc0dyZWdvcmlhbkxlYXBZZWFyXzEoeWVhcikgPyAxLjAgOiAyLjApCgkJKTsKCQlsZXQgbW9udGggPSBNYXRoLmZsb29yKCgoKHllYXJkYXkgKyBsZWFwYWRqKSAqIDEyLjApICsgMzczLjApIC8gMzY3LjApOwoJCWxldCBkYXkgPSAod2pkIC0gTnVtYmVyKF9ncmVnb3JpYW5Ub0p1bGlhbkRheV8zKHllYXIsIG1vbnRoLCAxLjApKSkgKyAxOwoJCXJldHVybiBbeWVhciwgbW9udGgsIGRheV07CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    let jd = p1;
    function mod(a, b) {
      return a - (b * Math.floor(a / b));
    }
    let wjd = Math.floor(jd - 0.5) + 0.5;
    let gregorianEpoch = 1721425.5;
    let depoch = wjd - gregorianEpoch;
    let quadricent = Math.floor(depoch / 146097.0);
    let dqc = mod(depoch, 146097.0);
    let cent = Math.floor(dqc / 36524.0);
    let dcent = mod(dqc, 36524.0);
    let quad = Math.floor(dcent / 1461.0);
    let dquad = mod(dcent, 1461.0);
    let yindex = Math.floor(dquad / 365.0);
    let year = (quadricent * 400.0) + (cent * 100.0) + (quad * 4.0) + yindex;
    if (!((cent == 4.0) || (yindex == 4.0))) {
      year++;
    }
    let yearday = wjd - Number(_gregorianToJulianDay_3(year, 1.0, 1.0));
    let leapadj = (wjd < Number(_gregorianToJulianDay_3(year, 3.0, 1.0)))
      ? 0.0
      : (_isGregorianLeapYear_1(year) ? 1.0 : 2.0);
    let month = Math.floor((((yearday + leapadj) * 12.0) + 373.0) / 367.0);
    let day = (wjd - Number(_gregorianToJulianDay_3(year, month, 1.0))) + 1;
    return [year, month, day];
  },
], [
  ["uncheckedJulianDayToJulian"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCS8qIGh0dHBzOi8vd3d3LmZvdXJtaWxhYi5jaC9kb2N1bWVudHMvY2FsZW5kYXIvY2FsZW5kYXIuanMgKi8KCQlsZXQgdGQgPSBwMSArIDAuNTsKCQlsZXQgeiA9IE1hdGguZmxvb3IodGQpOwoJCWxldCBhID0gejsKCQlsZXQgYiA9IGEgKyAxNTI0OwoJCWxldCBjID0gTWF0aC5mbG9vcigoYiAtIDEyMi4xKSAvIDM2NS4yNSk7CgkJbGV0IGQgPSBNYXRoLmZsb29yKDM2NS4yNSAqIGMpOwoJCWxldCBlID0gTWF0aC5mbG9vcigoYiAtIGQpIC8gMzAuNjAwMSk7CgkJbGV0IG1vbnRoID0gTWF0aC5mbG9vcigoZSA8IDE0KSA/IChlIC0gMSkgOiAoZSAtIDEzKSk7CgkJbGV0IHllYXIgPSBNYXRoLmZsb29yKChtb250aCA+IDIpID8gKGMgLSA0NzE2KSA6IChjIC0gNDcxNSkpOwoJCWxldCBkYXkgPSBiIC0gZCAtIE1hdGguZmxvb3IoMzAuNjAwMSAqIGUpOwoJCXJldHVybiBbeWVhciwgbW9udGgsIGRheV07CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    /* https://www.fourmilab.ch/documents/calendar/calendar.js */
    let td = p1 + 0.5;
    let z = Math.floor(td);
    let a = z;
    let b = a + 1524;
    let c = Math.floor((b - 122.1) / 365.25);
    let d = Math.floor(365.25 * c);
    let e = Math.floor((b - d) / 30.6001);
    let month = Math.floor((e < 14) ? (e - 1) : (e - 13));
    let year = Math.floor((month > 2) ? (c - 4716) : (c - 4715));
    let day = b - d - Math.floor(30.6001 * e);
    return [year, month, day];
  },
]]);
