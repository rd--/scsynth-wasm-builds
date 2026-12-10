/*  Requires: Date  */

_declareType_6(
  "DateAndTime",
  false,
  "DateAndTime",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["hiddenRepresentation"],
  "Date",
);
_declareMethodList_3(["DateAndTime"], "DateAndTime", [[
  ["Date", "dateAndTimeToDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZSgKCQkJWwoJCQkJc2VsZi55ZWFyLAoJCQkJc2VsZi5tb250aCwKCQkJCXNlbGYuZGF5T2ZNb250aAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1([_year_1(_self), _month_1(_self), _dayOfMonth_1(_self)]);
  }, ["self"]),
], [
  ["DateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VGltZSgpIC8gMTAwMC4wOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getTime() / 1000.0;
  }, ["self"]),
], [
  ["absoluteTimeInMilliseconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VGltZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getTime();
  }, ["self"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnllYXIsCgkJCXNlbGYubW9udGgsCgkJCXNlbGYuZGF5T2ZNb250aCwKCQkJc2VsZi5ob3VyLAoJCQlzZWxmLm1pbnV0ZSwKCQkJc2VsZi5mcmFjdGlvbmFsU2Vjb25kCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _year_1(_self),
      _month_1(_self),
      _dayOfMonth_1(_self),
      _hour_1(_self),
      _minute_1(_self),
      _fractionalSecond_1(_self),
    ];
  }, ["self"]),
], [
  ["dateAndTimeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24udG9JU09TdHJpbmcoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.toISOString();
  }, ["self"]),
], [
  ["dayOfMonth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDRGF0ZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCDate();
  }, ["self"]),
], [
  ["dayOfWeek"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDRGF5KCkgKyAxOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCDay() + 1;
  }, ["self"]),
], [
  ["fractionalSecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aG9sZVNlY29uZCArIChzZWxmLm1pbGxpc2Vjb25kIC8gMTAwMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _wholeSecond_1(_self),
      _solidus_2(_millisecond_1(_self), 1000n),
    );
  }, ["self"]),
], [
  ["hour"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDSG91cnMoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCHours();
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0RhdGVBbmRUaW1lICYgewoJCQlhRnVuY3Rpb24oc2VsZi5hYnNvbHV0ZVRpbWUsIGFuT2JqZWN0LmFic29sdXRlVGltZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isDateAndTime_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_absoluteTime_1(_self), _absoluteTime_1(_anObject));
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "aDate"],
  "eyA6c2VsZiA6YURhdGUgfAoJCXNlbGYuYWJzb2x1dGVUaW1lIDwgYURhdGUuYWJzb2x1dGVUaW1lCgl9",
  sl.annotateFunction(function (_self, _aDate) {
    /* Statements */
    return _lessThanSign_2(_absoluteTime_1(_self), _absoluteTime_1(_aDate));
  }, ["self", "aDate"]),
], [
  ["localeTimeString"],
  ["self", "localeName"],
  "eyA6c2VsZiA6bG9jYWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24udG9Mb2NhbGVUaW1lU3RyaW5nKF9sb2NhbGVOYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _localeName) {
    /* Primitive */
    return _self.hiddenRepresentation.toLocaleTimeString(_localeName);
  }, ["self", "localeName"]),
], [
  ["millisecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDTWlsbGlzZWNvbmRzKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMilliseconds();
  }, ["self"]),
], [
  ["minute"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDTWludXRlcygpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMinutes();
  }, ["self"]),
], [
  ["month"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDTW9udGgoKSArIDE7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCMonth() + 1;
  }, ["self"]),
], [
  ["offsetWholeSeconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTWF0aC5yb3VuZChfc2VsZi5oaWRkZW5SZXByZXNlbnRhdGlvbi5nZXRUaW1lem9uZU9mZnNldCgpICogNjApOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.round(_self.hiddenRepresentation.getTimezoneOffset() * 60);
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0RhdGVBbmRUaW1lKCUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuY29tcG9uZW50cwoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("DateAndTime(%)", [_components_1(_self)]);
  }, ["self"]),
], [
  ["wholeSecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDU2Vjb25kcygpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCSeconds();
  }, ["self"]),
], [
  ["year"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGlkZGVuUmVwcmVzZW50YXRpb24uZ2V0VVRDRnVsbFllYXIoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.hiddenRepresentation.getUTCFullYear();
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "DateAndTime", [[
  ["DateAndTime"],
  ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggOmhvdXIgOm1pbnV0ZSA6c2Vjb25kIHwKCQlEYXRlQW5kVGltZSgKCQkJW3llYXIsIG1vbnRoLCBkYXlPZk1vbnRoLCBob3VyLCBtaW51dGUsIHNlY29uZF0KCQkpCgl9",
  sl.annotateFunction(
    function (_year, _month, _dayOfMonth, _hour, _minute, _second) {
      /* Statements */
      return _DateAndTime_1([
        _year,
        _month,
        _dayOfMonth,
        _hour,
        _minute,
        _second,
      ]);
    },
    ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  ),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "DateAndTime", [[
  ["DateAndTime"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkRGF0ZUFuZFRpbWUoCgkJCXNlbGYucHJpbWl0aXZlRGF0ZUFuZFRpbWUKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedDateAndTime_1(_primitiveDateAndTime_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "DateAndTime", [[
  ["primitiveDateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERhdGUoX3NlbGYgKiAxMDAwKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Date(_self * 1000);
  }, ["self"]),
], [
  ["primitiveDateAndTime"],
  ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  "eyA6eWVhciA6bW9udGggOmRheU9mTW9udGggOmhvdXIgOm1pbnV0ZSA6c2Vjb25kIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHdob2xlU2Vjb25kID0gTWF0aC50cnVuYyhfc2Vjb25kKTsKCQljb25zdCBtaWxsaXNlY29uZCA9IChfc2Vjb25kIC0gd2hvbGVTZWNvbmQpICogMTAwMDsKCQlyZXR1cm4gbmV3IERhdGUoCgkJCURhdGUuVVRDKAoJCQkJX3llYXIsCgkJCQlfbW9udGggLSAxLAoJCQkJX2RheU9mTW9udGgsCgkJCQlfaG91ciwKCQkJCV9taW51dGUsCgkJCQl3aG9sZVNlY29uZCwKCQkJCW1pbGxpc2Vjb25kCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(
    function (_year, _month, _dayOfMonth, _hour, _minute, _second) {
      /* Primitive */
      const wholeSecond = Math.trunc(_second);
      const millisecond = (_second - wholeSecond) * 1000;
      return new Date(
        Date.UTC(
          _year,
          _month - 1,
          _dayOfMonth,
          _hour,
          _minute,
          wholeSecond,
          millisecond,
        ),
      );
    },
    ["year", "month", "dayOfMonth", "hour", "minute", "second"],
  ),
]]);
_declareMethodList_3(["List"], "DateAndTime", [[
  ["DateAndTime", "listToDateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCBGbG9hdFZlY3RvciB8CgkJCWxldCBbeWVhciwgbW9udGgsIGRheU9mTW9udGgsIGhvdXIsIG1pbnV0ZSwgc2Vjb25kXSA9IGVhY2g7CgkJCW5ld0RhdGVBbmRUaW1lKCkuaW5pdGlhbGl6ZVNsb3RzKAoJCQkJcHJpbWl0aXZlRGF0ZUFuZFRpbWUoCgkJCQkJeWVhciwKCQkJCQltb250aCwKCQkJCQlkYXlPZk1vbnRoLAoJCQkJCWhvdXIsCgkJCQkJbWludXRlLAoJCQkJCXNlY29uZAoJCQkJKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _each = _FloatVector_1(_each);
        let __SplVar1 = _assertIsOfSize_2(_each, 6n);
        let _year = _at_2(__SplVar1, 1n);
        let _month = _at_2(__SplVar1, 2n);
        let _dayOfMonth = _at_2(__SplVar1, 3n);
        let _hour = _at_2(__SplVar1, 4n);
        let _minute = _at_2(__SplVar1, 5n);
        let _second = _at_2(__SplVar1, 6n);
        return _initializeSlots_2(
          _newDateAndTime_0(),
          _primitiveDateAndTime_6(
            _year,
            _month,
            _dayOfMonth,
            _hour,
            _minute,
            _second,
          ),
        );
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "DateAndTime", [[
  ["isDateAndTimeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzI0IDI5XS5pbmNsdWRlcyhzZWxmLnNpemUpICYgewoJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbigKCQkJCSdeWzAtOV1bMC05XVswLTldWzAtOV0tWzAtOV1bMC05XS1bMC05XVswLTldVFswLTldWzAtOV06WzAtOV1bMC05XTpbMC05XVswLTldKC5bMC05XSspPyhbLStdWzAtOV1bMC05XTpbMC05XVswLTldfFopPyQnCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _includes_2([24n, 29n], _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _matchesRegularExpression_2(
          _self,
          "^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]T[0-9][0-9]:[0-9][0-9]:[0-9][0-9](.[0-9]+)?([-+][0-9][0-9]:[0-9][0-9]|Z)?$",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["parseDateAndTime"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRGF0ZUFuZFRpbWVTdHJpbmcuaWYgewoJCQluZXdEYXRlQW5kVGltZSgpLmluaXRpYWxpemVTbG90cygKCQkJCXNlbGYudW5jaGVja2VkUGFyc2VQcmltaXRpdmVEYXRlQW5kVGltZQoJCQkpCgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDateAndTimeString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_2(
          _newDateAndTime_0(),
          _uncheckedParsePrimitiveDateAndTime_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseDateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURhdGVBbmRUaW1lIHsKCQkJc2VsZi5lcnJvcigncGFyc2VEYXRlQW5kVGltZTogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDateAndTime_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDateAndTime: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedParsePrimitiveDateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERhdGUoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Date(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "DateAndTime", [[
  ["currentDateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3RGF0ZUFuZFRpbWUoKS5pbml0aWFsaXplU2xvdHMoCgkJCXNlbGYudW5jaGVja2VkQ3VycmVudERhdGVBbmRUaW1lCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(
      _newDateAndTime_0(),
      _uncheckedCurrentDateAndTime_1(_self),
    );
  }, ["self"]),
], [
  ["uncheckedCurrentDateAndTime"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgRGF0ZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return new Date();
  }, ["unused"]),
]]);
