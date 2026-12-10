_declareType_6(
  "Duration",
  false,
  "Duration",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["magnitude"],
  "Float",
);
_declareMethodList_3(["Duration"], "Duration", [[
  ["Duration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["Frequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJlcXVlbmN5KHNlbGYubWFnbml0dWRlLnJlY2lwcm9jYWwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Frequency_1(_reciprocal_1(_magnitude_1(_self)));
  }, ["self"]),
], [
  ["Quantity"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZi5tYWduaXR1ZGUsICdzZWNvbmQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_magnitude_1(_self), "second");
  }, ["self"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJRHVyYXRpb24oc2VsZi5tYWduaXR1ZGUuYWJzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Duration_1(_abs_1(_magnitude_1(_self)));
  }, ["self"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGIgPSBbMjQgNjAgNjBdOwoJCXNlbGYubWFnbml0dWRlLm1peGVkUmFkaXhFbmNvZGUoYikucGFkTGVmdChbNF0sIDApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _b = [24n, 60n, 60n];
    return _padLeft_3(_mixedRadixEncode_2(_magnitude_1(_self), _b), [4n], 0n);
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJRHVyYXRpb24oc2VsZi5tYWduaXR1ZGUgLyBhTnVtYmVyKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_solidus_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
], [
  ["durationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtkLCBoLCBtLCBzXSA9IHNlbGYuY29tcG9uZW50czsKCQknUCVEVCVIJU0lUycuZm9ybWF0KFtkLCBoLCBtLCBzXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_components_1(_self), 4n);
    let _d = _at_2(__SplVar1, 1n);
    let _h = _at_2(__SplVar1, 2n);
    let _m = _at_2(__SplVar1, 3n);
    let _s = _at_2(__SplVar1, 4n);
    return _format_2("P%DT%H%M%S", [_d, _h, _m, _s]);
  }, ["self"]),
], [
  ["inSeconds", "durationInSeconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYWduaXR1ZGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _magnitude_1(_self);
  }, ["self"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "aDuration"],
  "eyA6c2VsZiA6YUR1cmF0aW9uIHwKCQlzZWxmLm1hZ25pdHVkZSA8IGFEdXJhdGlvbi5pblNlY29uZHMKCX0=",
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _lessThanSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration));
  }, ["self", "aDuration"]),
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYWduaXR1ZGUgPSAwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_magnitude_1(_self), 0n);
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "aDuration"],
  "eyA6c2VsZiA6YUR1cmF0aW9uIHwKCQlEdXJhdGlvbihzZWxmLm1hZ25pdHVkZSArIGFEdXJhdGlvbi5pblNlY29uZHMpCgl9",
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _plusSign_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "aDuration"],
  "eyA6c2VsZiA6YUR1cmF0aW9uIHwKCQlEdXJhdGlvbihzZWxmLm1hZ25pdHVkZSAtIGFEdXJhdGlvbi5pblNlY29uZHMpCgl9",
  sl.annotateFunction(function (_self, _aDuration) {
    /* Statements */
    return _Duration_1(
      _hyphenMinus_2(_magnitude_1(_self), _inSeconds_1(_aDuration)),
    );
  }, ["self", "aDuration"]),
], [
  ["times", "asterisk"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJRHVyYXRpb24oc2VsZi5tYWduaXR1ZGUgKiBhTnVtYmVyKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _Duration_1(_asterisk_2(_magnitude_1(_self), _aNumber));
  }, ["self", "aNumber"]),
], [
  ["unit"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknc2Vjb25kJwoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "second";
  }, ["unused"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Duration", [[
  ["Duration"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJdW5jaGVja2VkRHVyYXRpb24oc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Float_1(_self);
    return _uncheckedDuration_1(_self);
  }, ["self"]),
], [
  ["Duration"],
  ["d", "h", "m", "s"],
  "eyA6ZCA6aCA6bSA6cyB8CgkJRHVyYXRpb24oCgkJCVtkLCBoLCBtLCBzXS5taXhlZFJhZGl4RGVjb2RlKAoJCQkJWzI0IDYwIDYwXQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_d, _h, _m, _s) {
    /* Statements */
    return _Duration_1(_mixedRadixDecode_2([_d, _h, _m, _s], [24n, 60n, 60n]));
  }, ["d", "h", "m", "s"]),
]]);
_declareMethodList_3(["String"], "Duration", [[
  ["parseDuration"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzSXNvODYwMUR1cmF0aW9uU3RyaW5nLmlmIHsKCQkJbGV0IFsKCQkJCXllYXJzLAoJCQkJbW9udGhzLAoJCQkJZGF5cywKCQkJCWhvdXJzLAoJCQkJbWludXRlcywKCQkJCXNlY29uZHMKCQkJXSA9IHNlbGYucGFyc2VDYWxlbmRhckR1cmF0aW9uLmNvbXBvbmVudHM7CgkJCSh5ZWFycyArIG1vbnRocyA+IDApLmlmIHsKCQkJCWVsc2VDbGF1c2UoKQoJCQl9IHsKCQkJCUR1cmF0aW9uKAoJCQkJCVtkYXlzLCBob3VycywgbWludXRlcywgc2Vjb25kc10ubWl4ZWRSYWRpeERlY29kZShbMjQgNjAgNjBdKQoJCQkJKQoJCQl9CgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isIso8601DurationString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(
          _components_1(_parseCalendarDuration_1(_self)),
          6n,
        );
        let _years = _at_2(__SplVar2, 1n);
        let _months = _at_2(__SplVar2, 2n);
        let _days = _at_2(__SplVar2, 3n);
        let _hours = _at_2(__SplVar2, 4n);
        let _minutes = _at_2(__SplVar2, 5n);
        let _seconds = _at_2(__SplVar2, 6n);
        return _if_3(
          _greaterThanSign_2(_plusSign_2(_years, _months), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Duration_1(
              _mixedRadixDecode_2([_days, _hours, _minutes, _seconds], [
                24n,
                60n,
                60n,
              ]),
            );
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
  ["parseDuration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUR1cmF0aW9uIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5wYXJzZUR1cmF0aW9uOiBpbnZhbGlkIGlucHV0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDuration_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseDuration: invalid input");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Duration", [[
  ["localTimeZoneOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5sb2NhbFRpbWVab25lT2Zmc2V0SW5NaW51dGVzCgkJLm1pbnV0ZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minutes_1(_localTimeZoneOffsetInMinutes_1(_self));
  }, ["self"]),
]]);
