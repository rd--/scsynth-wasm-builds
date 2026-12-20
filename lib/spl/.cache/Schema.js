_declareMethodList_3(["String"], "Schema", [[
  ["inferSchemaType"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQl7IHNlbGYuaXNCb29sZWFuU3RyaW5nIH0gLT4geyAnQm9vbGVhbicgfSwKCQkJeyBzZWxmLmlzRGVjaW1hbEludGVnZXJTdHJpbmcgfSAtPiB7ICdJbnRlZ2VyJyB9LAoJCQl7IHNlbGYuaXNGcmFjdGlvblN0cmluZyB9IC0+IHsgJ0ZyYWN0aW9uJyB9LAoJCQl7IHNlbGYuaXNDb21wbGV4U3RyaW5nIH0gLT4geyAnQ29tcGxleCcgfSwKCQkJeyBzZWxmLmlzRmxvYXRTdHJpbmcgfSAtPiB7ICdSZWFsJyB9LAoJCQl7IHNlbGYuaXNEYXRlU3RyaW5nIH0gLT4geyAnRGF0ZScgfSwKCQkJeyBzZWxmLmlzRGF0ZUFuZFRpbWVTdHJpbmcgfSAtPiB7ICdEYXRlQW5kVGltZScgfSwKCQkJeyBzZWxmLmlzSXNvODYwMUR1cmF0aW9uU3RyaW5nIH0gLT4geyAnRHVyYXRpb24nIH0sCgkJCXsgc2VsZi5pc1RpbWVTdHJpbmcgfSAtPiB7ICdUaW1lJyB9LAoJCQl0cnVlIC0+ICdTdHJpbmcnCgkJXS53aGljaAoJfQ==",
  function (_self) {
    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _isBooleanString_1(_self);
      }, function () {
        return "Boolean";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isDecimalIntegerString_1(_self);
      }, function () {
        return "Integer";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isFractionString_1(_self);
      }, function () {
        return "Fraction";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isComplexString_1(_self);
      }, function () {
        return "Complex";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isFloatString_1(_self);
      }, function () {
        return "Real";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isDateString_1(_self);
      }, function () {
        return "Date";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isDateAndTimeString_1(_self);
      }, function () {
        return "DateAndTime";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isIso8601DurationString_1(_self);
      }, function () {
        return "Duration";
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isTimeString_1(_self);
      }, function () {
        return "Time";
      }),
      _hyphenMinusGreaterThanSign_2(true, "String"),
    ]);
  },
], [
  ["schemaTypeParser"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdCb29sZWFuJyAtPiB7IHBhcnNlQm9vbGVhbi8yIH0sCgkJCQknSW50ZWdlcicgLT4geyBwYXJzZURlY2ltYWxJbnRlZ2VyLzIgfSwKCQkJCSdGcmFjdGlvbicgLT4geyBwYXJzZUZyYWN0aW9uLzIgfSwKCQkJCSdDb21wbGV4JyAtPiB7IHBhcnNlQ29tcGxleC8yIH0sCgkJCQknUmVhbCcgLT4geyBwYXJzZUZsb2F0LzIgfSwKCQkJCSdEYXRlJyAtPiB7IHBhcnNlRGF0ZS8yIH0sCgkJCQknRGF0ZUFuZFRpbWUnIC0+IHsgcGFyc2VEYXRlQW5kVGltZS8yIH0sCgkJCQknRHVyYXRpb24nIC0+IHsgcGFyc2VEdXJhdGlvbi8yIH0sCgkJCQknVGltZScgLT4geyBwYXJzZVRpbWUvMiB9LAoJCQkJJ1N0cmluZycgLT4geyB7IDpzIDpmLzAgfCBzIH0gfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ3NjaGVtYVR5cGVQYXJzZXI6IHVua25vd24gdHlwZScpCgkJfQoJfQ==",
  function (_self) {
    return _caseOf_3(_self, [
      _hyphenMinusGreaterThanSign_2("Boolean", function () {
        return _parseBoolean_2;
      }),
      _hyphenMinusGreaterThanSign_2("Integer", function () {
        return _parseDecimalInteger_2;
      }),
      _hyphenMinusGreaterThanSign_2("Fraction", function () {
        return _parseFraction_2;
      }),
      _hyphenMinusGreaterThanSign_2("Complex", function () {
        return _parseComplex_2;
      }),
      _hyphenMinusGreaterThanSign_2("Real", function () {
        return _parseFloat_2;
      }),
      _hyphenMinusGreaterThanSign_2("Date", function () {
        return _parseDate_2;
      }),
      _hyphenMinusGreaterThanSign_2("DateAndTime", function () {
        return _parseDateAndTime_2;
      }),
      _hyphenMinusGreaterThanSign_2("Duration", function () {
        return _parseDuration_2;
      }),
      _hyphenMinusGreaterThanSign_2("Time", function () {
        return _parseTime_2;
      }),
      _hyphenMinusGreaterThanSign_2("String", function () {
        return function (_s, _f_0) {
          sl.splArityCheck(
            _f_0,
            0,
            "Function definition: _s, _f_0",
          );

          return _s;
        };
      }),
    ], function () {
      return _error_2(_self, "schemaTypeParser: unknown type");
    });
  },
], [
  ["schemaTypePredicate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdCb29sZWFuJyAtPiB7IGlzQm9vbGVhbi8xIH0sCgkJCQknSW50ZWdlcicgLT4geyBpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSB9LAoJCQkJJ0ZyYWN0aW9uJyAtPiB7IGlzRnJhY3Rpb24vMSB9LAoJCQkJJ0NvbXBsZXgnIC0+IHsgaXNDb21wbGV4LzEgfSwKCQkJCSdSZWFsJyAtPiB7IGlzRmxvYXQvMSB9LAoJCQkJJ0RhdGUnIC0+IHsgaXNEYXRlLzEgfSwKCQkJCSdEYXRlQW5kVGltZScgLT4geyBpc0RhdGVBbmRUaW1lLzEgfSwKCQkJCSdEdXJhdGlvbicgLT4geyBpc0R1cmF0aW9uLzEgfSwKCQkJCSdUaW1lJyAtPiB7IGlzVGltZS8xIH0sCgkJCQknU3RyaW5nJyAtPiB7IGlzU3RyaW5nLzEgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ3NjaGVtYVR5cGVQcmVkaWNhdGU6IHVua25vd24gdHlwZScpCgkJfQoJfQ==",
  function (_self) {
    return _caseOf_3(_self, [
      _hyphenMinusGreaterThanSign_2("Boolean", function () {
        return _isBoolean_1;
      }),
      _hyphenMinusGreaterThanSign_2("Integer", function () {
        return _isIntegerValuedNumber_1;
      }),
      _hyphenMinusGreaterThanSign_2("Fraction", function () {
        return _isFraction_1;
      }),
      _hyphenMinusGreaterThanSign_2("Complex", function () {
        return _isComplex_1;
      }),
      _hyphenMinusGreaterThanSign_2("Real", function () {
        return _isFloat_1;
      }),
      _hyphenMinusGreaterThanSign_2("Date", function () {
        return _isDate_1;
      }),
      _hyphenMinusGreaterThanSign_2("DateAndTime", function () {
        return _isDateAndTime_1;
      }),
      _hyphenMinusGreaterThanSign_2("Duration", function () {
        return _isDuration_1;
      }),
      _hyphenMinusGreaterThanSign_2("Time", function () {
        return _isTime_1;
      }),
      _hyphenMinusGreaterThanSign_2("String", function () {
        return _isString_1;
      }),
    ], function () {
      return _error_2(_self, "schemaTypePredicate: unknown type");
    });
  },
]]);
_declareMethodList_3(["@Object"], "Schema", [[
  ["isSchemaType"],
  ["self", "schemaType"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSB8CgkJbGV0IGYvMSA9IHNjaGVtYVR5cGUuc2NoZW1hVHlwZVByZWRpY2F0ZTsKCQlmKHNlbGYpCgl9",
  function (_self, _schemaType) {
    let _f_1 = _schemaTypePredicate_1(_schemaType);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_self);
  },
]]);
_declareMethodList_3(["List"], "Schema", [[
  ["parseSchemaType"],
  ["self", "schemaType", "elseClause/0"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgcGFyc2VyLzIgPSBzY2hlbWFUeXBlLnNjaGVtYVR5cGVQYXJzZXI7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlwYXJzZXIoZWFjaCwgZWxzZUNsYXVzZS8wKQoJCX0KCX0=",
  function (_self, _schemaType, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _schemaType, _elseClause_0",
    );

    let _parser_2 = _schemaTypeParser_1(_schemaType);
    sl.splArityCheck(
      _parser_2,
      2,
      "Initializer: _parser_2",
    );
    return _collect_2(_self, function (_each) {
      return _parser_2(_each, _elseClause_0);
    });
  },
], [
  ["parseSchemaType"],
  ["self", "schemaType"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSB8CgkJc2VsZi5wYXJzZVNjaGVtYVR5cGUoc2NoZW1hVHlwZSkgewoJCQlzZWxmLmVycm9yKCdwYXJzZVNjaGVtZVR5cGU6IHVua25vd24gdHlwZSBvciBpbnZhbGlkIGlucHV0JykKCQl9Cgl9",
  function (_self, _schemaType) {
    return _parseSchemaType_3(_self, _schemaType, function () {
      return _error_2(_self, "parseSchemeType: unknown type or invalid input");
    });
  },
]]);
