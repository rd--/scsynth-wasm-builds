_declareMethodList_3(["String"], "Schema", [[
  ["inferSchemaType"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQl7IHNlbGYuaXNCb29sZWFuU3RyaW5nIH0gLT4geyAnQm9vbGVhbicgfSwKCQkJeyBzZWxmLmlzRGVjaW1hbEludGVnZXJTdHJpbmcgfSAtPiB7ICdJbnRlZ2VyJyB9LAoJCQl7IHNlbGYuaXNGcmFjdGlvblN0cmluZyB9IC0+IHsgJ0ZyYWN0aW9uJyB9LAoJCQl7IHNlbGYuaXNDb21wbGV4U3RyaW5nIH0gLT4geyAnQ29tcGxleCcgfSwKCQkJeyBzZWxmLmlzRmxvYXRTdHJpbmcgfSAtPiB7ICdSZWFsJyB9LAoJCQl7IHNlbGYuaXNEYXRlU3RyaW5nIH0gLT4geyAnRGF0ZScgfSwKCQkJeyBzZWxmLmlzRGF0ZUFuZFRpbWVTdHJpbmcgfSAtPiB7ICdEYXRlQW5kVGltZScgfSwKCQkJeyBzZWxmLmlzSXNvODYwMUR1cmF0aW9uU3RyaW5nIH0gLT4geyAnRHVyYXRpb24nIH0sCgkJCXsgc2VsZi5pc1RpbWVTdHJpbmcgfSAtPiB7ICdUaW1lJyB9LAoJCQl0cnVlIC0+ICdTdHJpbmcnCgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isBooleanString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Boolean";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isDecimalIntegerString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Integer";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isFractionString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Fraction";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isComplexString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Complex";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isFloatString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Real";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isDateString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Date";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isDateAndTimeString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "DateAndTime";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isIso8601DurationString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Duration";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isTimeString_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Time";
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(true, "String"),
    ]);
  }, ["self"]),
], [
  ["schemaTypeParser"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdCb29sZWFuJyAtPiB7IHBhcnNlQm9vbGVhbi8yIH0sCgkJCQknSW50ZWdlcicgLT4geyBwYXJzZURlY2ltYWxJbnRlZ2VyLzIgfSwKCQkJCSdGcmFjdGlvbicgLT4geyBwYXJzZUZyYWN0aW9uLzIgfSwKCQkJCSdDb21wbGV4JyAtPiB7IHBhcnNlQ29tcGxleC8yIH0sCgkJCQknUmVhbCcgLT4geyBwYXJzZUZsb2F0LzIgfSwKCQkJCSdEYXRlJyAtPiB7IHBhcnNlRGF0ZS8yIH0sCgkJCQknRGF0ZUFuZFRpbWUnIC0+IHsgcGFyc2VEYXRlQW5kVGltZS8yIH0sCgkJCQknRHVyYXRpb24nIC0+IHsgcGFyc2VEdXJhdGlvbi8yIH0sCgkJCQknVGltZScgLT4geyBwYXJzZVRpbWUvMiB9LAoJCQkJJ1N0cmluZycgLT4geyB7IDpzIDpmLzAgfCBzIH0gfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ3NjaGVtYVR5cGVQYXJzZXI6IHVua25vd24gdHlwZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "Boolean",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseBoolean_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Integer",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseDecimalInteger_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Fraction",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseFraction_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Complex",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseComplex_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Real",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseFloat_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Date",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseDate_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "DateAndTime",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseDateAndTime_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Duration",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseDuration_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Time",
          sl.annotateFunction(function () {
            /* Statements */
            return _parseTime_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "String",
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_s, _f_0) {
              sl.splArityCheck(
                _f_0,
                0,
                "Function definition: _s, _f_0",
              ); /* Statements */
              return _s;
            }, ["s", "f/0"]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "schemaTypeParser: unknown type");
      }, []),
    );
  }, ["self"]),
], [
  ["schemaTypePredicate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdCb29sZWFuJyAtPiB7IGlzQm9vbGVhbi8xIH0sCgkJCQknSW50ZWdlcicgLT4geyBpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSB9LAoJCQkJJ0ZyYWN0aW9uJyAtPiB7IGlzRnJhY3Rpb24vMSB9LAoJCQkJJ0NvbXBsZXgnIC0+IHsgaXNDb21wbGV4LzEgfSwKCQkJCSdSZWFsJyAtPiB7IGlzRmxvYXQvMSB9LAoJCQkJJ0RhdGUnIC0+IHsgaXNEYXRlLzEgfSwKCQkJCSdEYXRlQW5kVGltZScgLT4geyBpc0RhdGVBbmRUaW1lLzEgfSwKCQkJCSdEdXJhdGlvbicgLT4geyBpc0R1cmF0aW9uLzEgfSwKCQkJCSdUaW1lJyAtPiB7IGlzVGltZS8xIH0sCgkJCQknU3RyaW5nJyAtPiB7IGlzU3RyaW5nLzEgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ3NjaGVtYVR5cGVQcmVkaWNhdGU6IHVua25vd24gdHlwZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "Boolean",
          sl.annotateFunction(function () {
            /* Statements */
            return _isBoolean_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Integer",
          sl.annotateFunction(function () {
            /* Statements */
            return _isIntegerValuedNumber_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Fraction",
          sl.annotateFunction(function () {
            /* Statements */
            return _isFraction_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Complex",
          sl.annotateFunction(function () {
            /* Statements */
            return _isComplex_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Real",
          sl.annotateFunction(function () {
            /* Statements */
            return _isFloat_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Date",
          sl.annotateFunction(function () {
            /* Statements */
            return _isDate_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "DateAndTime",
          sl.annotateFunction(function () {
            /* Statements */
            return _isDateAndTime_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Duration",
          sl.annotateFunction(function () {
            /* Statements */
            return _isDuration_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Time",
          sl.annotateFunction(function () {
            /* Statements */
            return _isTime_1;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "String",
          sl.annotateFunction(function () {
            /* Statements */
            return _isString_1;
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "schemaTypePredicate: unknown type");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Schema", [[
  ["isSchemaType"],
  ["self", "schemaType"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSB8CgkJbGV0IGYvMSA9IHNjaGVtYVR5cGUuc2NoZW1hVHlwZVByZWRpY2F0ZTsKCQlmKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _schemaType) {
    /* Statements */
    let _f_1 = _schemaTypePredicate_1(_schemaType);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "schemaType"]),
]]);
_declareMethodList_3(["List"], "Schema", [[
  ["parseSchemaType"],
  ["self", "schemaType", "elseClause/0"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgcGFyc2VyLzIgPSBzY2hlbWFUeXBlLnNjaGVtYVR5cGVQYXJzZXI7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlwYXJzZXIoZWFjaCwgZWxzZUNsYXVzZS8wKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _schemaType, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _schemaType, _elseClause_0",
    ); /* Statements */
    let _parser_2 = _schemaTypeParser_1(_schemaType);
    sl.splArityCheck(_parser_2, 2, "Initializer: _parser_2");
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _parser_2(_each, _elseClause_0);
      }, ["each"]),
    );
  }, ["self", "schemaType", "elseClause/0"]),
], [
  ["parseSchemaType"],
  ["self", "schemaType"],
  "eyA6c2VsZiA6c2NoZW1hVHlwZSB8CgkJc2VsZi5wYXJzZVNjaGVtYVR5cGUoc2NoZW1hVHlwZSkgewoJCQlzZWxmLmVycm9yKCdwYXJzZVNjaGVtZVR5cGU6IHVua25vd24gdHlwZSBvciBpbnZhbGlkIGlucHV0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _schemaType) {
    /* Statements */
    return _parseSchemaType_3(
      _self,
      _schemaType,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "parseSchemeType: unknown type or invalid input",
        );
      }, []),
    );
  }, ["self", "schemaType"]),
]]);
