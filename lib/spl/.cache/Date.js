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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["DateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZUFuZFRpbWUoc2VsZi5hYnNvbHV0ZVRpbWUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _DateAndTime_1(_absoluteTime_1(_self));
  }, ["self"]),
], [
  ["Time"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZShzZWxmLmFic29sdXRlVGltZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Time_1(_absoluteTime_1(_self));
  }, ["self"]),
], [
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZVN0YW1wKHNlbGYuYWJzb2x1dGVUaW1lKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_absoluteTime_1(_self));
  }, ["self"]),
], [
  ["absoluteTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0VGltZSgpIC8gMTAwMC4wOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getTime() / 1000.0;
  }, ["self"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIsCgkJCXNlbGYubW9udGgsCgkJCXNlbGYuZGF5T2ZNb250aAoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_year_1(_self), _month_1(_self), _dayOfMonth_1(_self)];
  }, ["self"]),
], [
  ["dateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIuY29uY2lzZVByaW50U3RyaW5nLAoJCQlzZWxmLm1vbnRoLmNvbmNpc2VQcmludFN0cmluZy5wYWRMZWZ0KFsyXSwgJzAnKSwKCQkJc2VsZi5kYXlPZk1vbnRoLmNvbmNpc2VQcmludFN0cmluZy5wYWRMZWZ0KFsyXSwgJzAnKQoJCV0uc3RyaW5nSm9pbignLScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_2([
      _concisePrintString_1(_year_1(_self)),
      _padLeft_3(_concisePrintString_1(_month_1(_self)), [2n], "0"),
      _padLeft_3(_concisePrintString_1(_dayOfMonth_1(_self)), [2n], "0"),
    ], "-");
  }, ["self"]),
], [
  ["dayOfMonth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmdldFVUQ0RhdGUoKSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.getUTCDate());
  }, ["self"]),
], [
  ["dayOfWeek"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmdldFVUQ0RheSgpKSArIDFuOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.getUTCDay()) + 1n;
  }, ["self"]),
], [
  ["dayOfYear"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHkgPSBzZWxmLnllYXI7CgkJbGV0IG0gPSBzZWxmLm1vbnRoOwoJCWxldCBkID0gc2VsZi5kYXlPZk1vbnRoOwoJCWxldCB0MSA9IERhdGUoeSwgbSwgZCkuYWJzb2x1dGVUaW1lOwoJCWxldCB0MiA9IERhdGUoeSwgMSwgMSkuYWJzb2x1dGVUaW1lOwoJCSh0MSAtIHQyKSAvICgyNCAqIDYwICogNjApICsgMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0RhdGUgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmFic29sdXRlVGltZSwgYW5PYmplY3QuYWJzb2x1dGVUaW1lKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isDate_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_absoluteTime_1(_self), _absoluteTime_1(_anObject));
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "aDate"],
  "eyA6c2VsZiA6YURhdGUgfAoJCWlzTGVzc09uKHNlbGYsIGFEYXRlLCBhYnNvbHV0ZVRpbWUvMSkKCX0=",
  sl.annotateFunction(function (_self, _aDate) {
    /* Statements */
    return _isLessOn_3(_self, _aDate, _absoluteTime_1);
  }, ["self", "aDate"]),
], [
  ["julianDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qdWxpYW5EYXkuanVsaWFuRGF5VG9KdWxpYW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _julianDayToJulian_1(_julianDay_1(_self));
  }, ["self"]),
], [
  ["julianDay"],
  ["self"],
  "eyA6c2VsZiB8CgkJZ3JlZ29yaWFuVG9KdWxpYW5EYXkoCgkJCXNlbGYueWVhciwKCQkJc2VsZi5tb250aCwKCQkJc2VsZi5kYXlPZk1vbnRoCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gregorianToJulianDay_3(
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
    );
  }, ["self"]),
], [
  ["month"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmdldFVUQ01vbnRoKCkpICsgMW47CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.getUTCMonth()) + 1n;
  }, ["self"]),
], [
  ["ordinalDateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIuY29uY2lzZVByaW50U3RyaW5nLAoJCQlzZWxmLmRheU9mWWVhci5jb25jaXNlUHJpbnRTdHJpbmcucGFkTGVmdChbM10sICcwJykKCQldLnN0cmluZ0pvaW4oJy0nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_2([
      _concisePrintString_1(_year_1(_self)),
      _padLeft_3(_concisePrintString_1(_dayOfYear_1(_self)), [3n], "0"),
    ], "-");
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0RhdGUoJSwgJSwgJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi55ZWFyLAoJCQkJc2VsZi5tb250aCwKCQkJCXNlbGYuZGF5T2ZNb250aAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Date(%, %, %)", [
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
    ]);
  }, ["self"]),
], [
  ["year"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmdldFVUQ0Z1bGxZZWFyKCkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.getUTCFullYear());
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Date", [[
  ["Date", "absoluteTimeToDate"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJc2VsZi51bmNoZWNrZWREYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedDate_1(_self);
  }, ["self"]),
], [
  ["Date"],
  ["year", "month", "dayOfMonth"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggfAoJCURhdGUoCgkJCVt5ZWFyLCBtb250aCwgZGF5T2ZNb250aF0KCQkpCgl9",
  sl.annotateFunction(function (_year, _month, _dayOfMonth) {
    /* Statements */
    return _Date_1([_year, _month, _dayOfMonth]);
  }, ["year", "month", "dayOfMonth"]),
], [
  ["JulianDate"],
  ["year", "month", "day"],
  "eyA6eWVhciA6bW9udGggOmRheSB8CgkJanVsaWFuVG9KdWxpYW5EYXkoCgkJCXllYXIsCgkJCW1vbnRoLAoJCQlkYXkKCQkpLmZyb21KdWxpYW5EYXkKCX0=",
  sl.annotateFunction(function (_year, _month, _day) {
    /* Statements */
    return _fromJulianDay_1(_julianToJulianDay_3(_year, _month, _day));
  }, ["year", "month", "day"]),
], [
  ["fromJulianDay"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt5ZWFyLCBtb250aCwgZGF5XSA9IHNlbGYuanVsaWFuRGF5VG9HcmVnb3JpYW47CgkJRGF0ZSh5ZWFyLCBtb250aCwgZGF5LmNlaWxpbmcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_julianDayToGregorian_1(_self), 3n);
    let _year = _at_2(__SplVar1, 1n);
    let _month = _at_2(__SplVar1, 2n);
    let _day = _at_2(__SplVar1, 3n);
    return _Date_3(_year, _month, _ceiling_1(_day));
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Date", [[
  ["uncheckedDate"],
  ["secondsFromEpoch"],
  "eyA6c2Vjb25kc0Zyb21FcG9jaCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERhdGUoc2wudG9GbG9hdChfc2Vjb25kc0Zyb21FcG9jaCkgKiAxMDAwLjApOwoJCT4KCX0=",
  sl.annotateFunction(function (_secondsFromEpoch) {
    /* Primitive */
    return new Date(sl.toFloat(_secondsFromEpoch) * 1000.0);
  }, ["secondsFromEpoch"]),
], [
  ["uncheckedDate"],
  ["year", "month", "dayOfMonth"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgZCA9IG5ldyBEYXRlKAoJCQlEYXRlLlVUQygKCQkJCV95ZWFyLAoJCQkJX21vbnRoIC0gMSwKCQkJCV9kYXlPZk1vbnRoLAoJCQkJMCwKCQkJCTAsCgkJCQkwLAoJCQkJMAoJCQkpCgkJKTsKCQlkLnNldEZ1bGxZZWFyKF95ZWFyKTsKCQlyZXR1cm4gZDsKCQk+Cgl9",
  sl.annotateFunction(function (_year, _month, _dayOfMonth) {
    /* Primitive */
    const d = new Date(
      Date.UTC(
        _year,
        _month - 1,
        _dayOfMonth,
        0,
        0,
        0,
        0,
      ),
    );
    d.setFullYear(_year);
    return d;
  }, ["year", "month", "dayOfMonth"]),
]]);
_declareMethodList_3(["List"], "Date", [[
  ["Date", "listToDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCBGbG9hdFZlY3RvciB8CgkJCWxldCBbeWVhciwgbW9udGgsIGRheU9mTW9udGhdID0gZWFjaDsKCQkJdW5jaGVja2VkRGF0ZSh5ZWFyLCBtb250aCwgZGF5T2ZNb250aCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _each = _FloatVector_1(_each);
        let __SplVar2 = _assertIsOfSize_2(_each, 3n);
        let _year = _at_2(__SplVar2, 1n);
        let _month = _at_2(__SplVar2, 2n);
        let _dayOfMonth = _at_2(__SplVar2, 3n);
        return _uncheckedDate_3(_year, _month, _dayOfMonth);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Date", [[
  ["isDateString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC05XVswLTldWzAtOV1bMC05XS1bMC05XVswLTldLVswLTldWzAtOV0kJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$",
    );
  }, ["self"]),
], [
  ["parseDate"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQkoc2VsZi5zaXplID0gMTAgJiB7IHNlbGYuaXNEYXRlU3RyaW5nIH0pLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZURhdGUKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_size_1(_self), 10n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isDateString_1(_self);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseDate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURhdGUgewoJCQlzZWxmLmVycm9yKCdwYXJzZURhdGU6IGludmFsaWQgc2l6ZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDate_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDate: invalid size");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedParseDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERhdGUoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Date(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Date", [[
  ["currentDate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgRGF0ZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return new Date();
  }, ["unused"]),
]]);
_declareMethodList_3(["Float", "Integer"], "Date", [[
  ["gregorianToJulianDay"],
  ["year", "month", "day"],
  "eyA6eWVhciBGbG9hdCA6bW9udGggRmxvYXQgOmRheSBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCWxldCBncmVnb3JpYW5FcG9jaCA9IDFfNzIxXzQyNS41OwoJCSgKCQkJKGdyZWdvcmlhbkVwb2NoIC0gMS4wKQoJCQkrCgkJCSgzNjUuMCAqICh5ZWFyIC0gMS4wKSkKCQkJKwoJCQlmbG9vcigoeWVhciAtIDEuMCkgLyA0LjApCgkJCSsKCQkJKDAuMCAtIGZsb29yKCh5ZWFyIC0gMS4wKSAvIDEwMC4wKSkKCQkJKwoJCQlmbG9vcigoeWVhciAtIDEuMCkgLyA0MDAuMCkKCQkJKwoJCQlmbG9vcigKCQkJCSgoKDM2Ny4wICogbW9udGgpIC0gMzYyLjApIC8gMTIuMCkKCQkJCSsKCQkJCShtb250aCA8PSAyLjApLmlmIHsKCQkJCQkwLjAKCQkJCX0gewoJCQkJCXllYXIuaXNHcmVnb3JpYW5MZWFwWWVhci5pZiB7IC0xLjAgfSB7IC0yLjAgfQoJCQkJfQoJCQkJKwoJCQkJZGF5CgkJCSkKCQkpLmNlaWxpbmcKCX0=",
  sl.annotateFunction(function (_year, _month, _day) {
    /* Statements */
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
              _if_3(
                _lessThanSignEqualsSign_2(_month, 2.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0.0;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _isGregorianLeapYear_1(_year),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return -1.0;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return -2.0;
                    }, []),
                  );
                }, []),
              ),
            ),
            _day,
          ),
        ),
      ),
    );
  }, ["year", "month", "day"]),
], [
  ["isGregorianLeapYear"],
  ["year"],
  "eyA6eWVhciBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCSh5ZWFyICUgNC4wID0gMC4wKSAmIHsKCQkJKAoJCQkJKHllYXIgJSAxMDAuMCA9IDAuMCkgJiB7CgkJCQkJeWVhciAlIDQwMC4wICE9IDAuMAoJCQkJfQoJCQkpLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_year) {
    /* Statements */
    _year = _Float_1(_year);
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_year, 4.0), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(
          _ampersand_2(
            _equalsSign_2(_percentSign_2(_year, 100.0), 0.0),
            sl.annotateFunction(function () {
              /* Statements */
              return _exclamationMarkEqualsSign_2(
                _percentSign_2(_year, 400.0),
                0.0,
              );
            }, []),
          ),
        );
      }, []),
    );
  }, ["year"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Date", [[
  ["julianDayToGregorian"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkSnVsaWFuRGF5VG9HcmVnb3JpYW4oc2VsZikucm91bmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _round_1(_uncheckedJulianDayToGregorian_1(_self));
  }, ["self"]),
], [
  ["julianDayToJulian"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkSnVsaWFuRGF5VG9KdWxpYW4oc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedJulianDayToJulian_1(_self);
  }, ["self"]),
], [
  ["julianToJulianDay"],
  ["year", "month", "day"],
  "eyA6eWVhciBGbG9hdCA6bW9udGggRmxvYXQgOmRheSBGbG9hdCB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCShtb250aCA8PSAyLjApLmlmVHJ1ZSB7CgkJCXllYXIgOj0geWVhciAtIDEuMDsKCQkJbW9udGggOj0gbW9udGggKyAxMi4wCgkJfTsKCQkoCgkJCSgKCQkJCWZsb29yKCgzNjUuMjUgKiAoeWVhciArIDQ3MTYuMCkpKQoJCQkJKwoJCQkJZmxvb3IoKDMwLjYwMDEgKiAobW9udGggKyAxLjApKSkKCQkJCSsKCQkJCWRheQoJCQkpCgkJCS0KCQkJMTUyNC41CgkJKS5jZWlsaW5nCgl9",
  sl.annotateFunction(function (_year, _month, _day) {
    /* Statements */
    _year = _Float_1(_year);
    _month = _Float_1(_month);
    _day = _Float_1(_day);
    _ifTrue_2(
      _lessThanSignEqualsSign_2(_month, 2.0),
      sl.annotateFunction(function () {
        /* Statements */
        _year = _hyphenMinus_2(_year, 1.0);
        return _month = _plusSign_2(_month, 12.0);
      }, []),
    );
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
  }, ["year", "month", "day"]),
]]);
_declareMethodList_3(["Float"], "Date", [[
  ["uncheckedJulianDayToGregorian"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCTxwcmltaXRpdmU6CgkJbGV0IGpkID0gX3NlbGY7CgkJZnVuY3Rpb24gbW9kKGEsIGIpIHsgcmV0dXJuIGEgLSAoYiAqIE1hdGguZmxvb3IoYSAvIGIpKTsgfQoJCWxldCB3amQgPSBNYXRoLmZsb29yKGpkIC0gMC41KSArIDAuNTsKCQlsZXQgZ3JlZ29yaWFuRXBvY2ggPSAxNzIxNDI1LjU7CgkJbGV0IGRlcG9jaCA9IHdqZCAtIGdyZWdvcmlhbkVwb2NoOwoJCWxldCBxdWFkcmljZW50ID0gTWF0aC5mbG9vcihkZXBvY2ggLyAxNDYwOTcpOwoJCWxldCBkcWMgPSBtb2QoZGVwb2NoLCAxNDYwOTcpOwoJCWxldCBjZW50ID0gTWF0aC5mbG9vcihkcWMgLyAzNjUyNCk7CgkJbGV0IGRjZW50ID0gbW9kKGRxYywgMzY1MjQpOwoJCWxldCBxdWFkID0gTWF0aC5mbG9vcihkY2VudCAvIDE0NjEpOwoJCWxldCBkcXVhZCA9IG1vZChkY2VudCwgMTQ2MSk7CgkJbGV0IHlpbmRleCA9IE1hdGguZmxvb3IoZHF1YWQgLyAzNjUpOwoJCWxldCB5ZWFyID0gKHF1YWRyaWNlbnQgKiA0MDApICsgKGNlbnQgKiAxMDApICsgKHF1YWQgKiA0KSArIHlpbmRleDsKCQlpZiAoISgoY2VudCA9PSA0KSB8fCAoeWluZGV4ID09IDQpKSkgewoJCQl5ZWFyKys7CgkJfQoJCWxldCB5ZWFyZGF5ID0gd2pkIC0gc2wudG9GbG9hdChfZ3JlZ29yaWFuVG9KdWxpYW5EYXlfMyh5ZWFyLCAxLjAsIDEuMCkpOwoJCWxldCBsZWFwYWRqID0gKAoJCQkod2pkIDwgc2wudG9GbG9hdChfZ3JlZ29yaWFuVG9KdWxpYW5EYXlfMyh5ZWFyLCAzLCAxKSkpCgkJCT8gMAoJCQk6IChfaXNHcmVnb3JpYW5MZWFwWWVhcl8xKHllYXIpID8gMSA6IDIpCgkJKTsKCQlsZXQgbW9udGggPSBNYXRoLmZsb29yKCgoKHllYXJkYXkgKyBsZWFwYWRqKSAqIDEyKSArIDM3MykgLyAzNjcpOwoJCWxldCBkYXkgPSAod2pkIC0gc2wudG9GbG9hdChfZ3JlZ29yaWFuVG9KdWxpYW5EYXlfMyh5ZWFyLCBtb250aCwgMS4wKSkpICsgMTsKCQlyZXR1cm4gW3llYXIsIG1vbnRoLCBkYXldOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let jd = _self;
    function mod(a, b) {
      return a - (b * Math.floor(a / b));
    }
    let wjd = Math.floor(jd - 0.5) + 0.5;
    let gregorianEpoch = 1721425.5;
    let depoch = wjd - gregorianEpoch;
    let quadricent = Math.floor(depoch / 146097);
    let dqc = mod(depoch, 146097);
    let cent = Math.floor(dqc / 36524);
    let dcent = mod(dqc, 36524);
    let quad = Math.floor(dcent / 1461);
    let dquad = mod(dcent, 1461);
    let yindex = Math.floor(dquad / 365);
    let year = (quadricent * 400) + (cent * 100) + (quad * 4) + yindex;
    if (!((cent == 4) || (yindex == 4))) {
      year++;
    }
    let yearday = wjd - sl.toFloat(_gregorianToJulianDay_3(year, 1.0, 1.0));
    let leapadj = (wjd < sl.toFloat(_gregorianToJulianDay_3(year, 3, 1)))
      ? 0
      : (_isGregorianLeapYear_1(year) ? 1 : 2);
    let month = Math.floor((((yearday + leapadj) * 12) + 373) / 367);
    let day = (wjd - sl.toFloat(_gregorianToJulianDay_3(year, month, 1.0))) + 1;
    return [year, month, day];
  }, ["self"]),
], [
  ["uncheckedJulianDayToJulian"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly93d3cuZm91cm1pbGFiLmNoL2RvY3VtZW50cy9jYWxlbmRhci9jYWxlbmRhci5qcyAqLwoJCTxwcmltaXRpdmU6CgkJbGV0IHRkID0gX3NlbGYgKyAwLjU7CgkJbGV0IHogPSBNYXRoLmZsb29yKHRkKTsKCQlsZXQgYSA9IHo7CgkJbGV0IGIgPSBhICsgMTUyNDsKCQlsZXQgYyA9IE1hdGguZmxvb3IoKGIgLSAxMjIuMSkgLyAzNjUuMjUpOwoJCWxldCBkID0gTWF0aC5mbG9vcigzNjUuMjUgKiBjKTsKCQlsZXQgZSA9IE1hdGguZmxvb3IoKGIgLSBkKSAvIDMwLjYwMDEpOwoJCWxldCBtb250aCA9IE1hdGguZmxvb3IoKGUgPCAxNCkgPyAoZSAtIDEpIDogKGUgLSAxMykpOwoJCWxldCB5ZWFyID0gTWF0aC5mbG9vcigobW9udGggPiAyKSA/IChjIC0gNDcxNikgOiAoYyAtIDQ3MTUpKTsKCQlsZXQgZGF5ID0gYiAtIGQgLSBNYXRoLmZsb29yKDMwLjYwMDEgKiBlKTsKCQlyZXR1cm4gW3llYXIsIG1vbnRoLCBkYXldOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let td = _self + 0.5;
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
  }, ["self"]),
]]);
