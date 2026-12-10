/*  Requires: Url  */

_declareMethodList_3(["String"], "TerseGuide", [[
  ["terseGuideSummary"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHRvdGFsVGVzdENvdW50ID0gMDsKCQlsZXQgdG90YWxQYXNzQ291bnQgPSAwOwoJCWxldCBhcmVhcyA9IHNlbGYucGFyYWdyYXBoczsKCQlsZXQgdmVyYm9zZUxldmVsID0gb3B0aW9ucy5hdCgndmVyYm9zZUxldmVsJyk7CgkJJ1RlcnNlIEd1aWRlIFN1bW1hcnk6IEFyZWFzID0gJScuZm9ybWF0KFthcmVhcy5zaXplXSkucHJpbnRMaW5lOwoJCWFyZWFzLmRvIHsgOmFyZWEgfAoJCQlsZXQgZW50cmllcyA9IGFyZWEubGluZXMucmVqZWN0IHsgOmxpbmUgfAoJCQkJbGluZS5pc0VtcHR5IHwgewoJCQkJCWxpbmUgPSAnYGBgJwoJCQkJfQoJCQl9OwoJCQlsZXQgdGVzdENvdW50ID0gZW50cmllcy5zaXplIC0gMTsKCQkJbGV0IGZhaWxDb3VudCA9IDA7CgkJCWxldCBwYXNzQ291bnQgPSAwOwoJCQkodmVyYm9zZUxldmVsID4gMCkuaWZUcnVlIHsKCQkJCWVudHJpZXNbMV0ucHJpbnRMaW5lCgkJCX07CgkJCTIudG9Db2xsZWN0KHRlc3RDb3VudCArIDEpIHsgOmluZGV4IHwKCQkJCWxldCB0ZXN0ID0gZW50cmllc1tpbmRleF07CgkJCQkodmVyYm9zZUxldmVsID4gMSkuaWZUcnVlIHsKCQkJCQl0ZXN0LnByaW50TGluZQoJCQkJfTsKCQkJCShzeXN0ZW0uZXZhbHVhdGUodGVzdCkgPSB0cnVlKS5pZiB7CgkJCQkJcGFzc0NvdW50IDo9IHBhc3NDb3VudCArIDEKCQkJCX0gewoJCQkJCWZhaWxDb3VudCA6PSBmYWlsQ291bnQgKyAxOwoJCQkJCSgnCUVycm9yOiAnICsrIHRlc3QpLnByaW50TGluZQoJCQkJfQoJCQl9OwoJCQl0b3RhbFRlc3RDb3VudCA6PSB0b3RhbFRlc3RDb3VudCArIHRlc3RDb3VudDsKCQkJdG90YWxQYXNzQ291bnQgOj0gdG90YWxQYXNzQ291bnQgKyBwYXNzQ291bnQ7CgkJCSh2ZXJib3NlTGV2ZWwgPiAwKS5pZlRydWUgewoJCQkJWwoJCQkJCScJPT4gJywKCQkJCQlwYXNzQ291bnQsICcgLyAnLCB0ZXN0Q291bnQsCgkJCQkJKGZhaWxDb3VudCA+IDApLmlmIHsKCQkJCQkJJyAoJSBGYWlsdXJlcyknLmZvcm1hdChbZmFpbENvdW50XSkKCQkJCQl9IHsKCQkJCQkJJycKCQkJCQl9CgkJCQldLnN0cmluZ0pvaW4ucHJpbnRMaW5lCgkJCX0KCQl9OwoJCSdUb3RhbCA9PiAlIC8gJScuZm9ybWF0KFt0b3RhbFBhc3NDb3VudCwgdG90YWxUZXN0Q291bnRdKS5wcmludExpbmUKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _totalTestCount = 0n;
    let _totalPassCount = 0n;
    let _areas = _paragraphs_1(_self);
    let _verboseLevel = _at_2(_options, "verboseLevel");
    _printLine_1(
      _format_2("Terse Guide Summary: Areas = %", [_size_1(_areas)]),
    );
    _do_2(
      _areas,
      sl.annotateFunction(function (_area) {
        /* Statements */
        let _entries = _reject_2(
          _lines_1(_area),
          sl.annotateFunction(function (_line) {
            /* Statements */
            return _verticalLine_2(
              _isEmpty_1(_line),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_line, "```");
              }, []),
            );
          }, ["line"]),
        );
        let _testCount = _hyphenMinus_2(_size_1(_entries), 1n);
        let _failCount = 0n;
        let _passCount = 0n;
        _ifTrue_2(
          _greaterThanSign_2(_verboseLevel, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _printLine_1(_at_2(_entries, 1n));
          }, []),
        );
        _toCollect_3(
          2n,
          _plusSign_2(_testCount, 1n),
          sl.annotateFunction(function (_index) {
            /* Statements */
            let _test = _at_2(_entries, _index);
            _ifTrue_2(
              _greaterThanSign_2(_verboseLevel, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(_test);
              }, []),
            );
            return _if_3(
              _equalsSign_2(_evaluate_2(_system, _test), true),
              sl.annotateFunction(function () {
                /* Statements */
                return _passCount = _plusSign_2(_passCount, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _failCount = _plusSign_2(_failCount, 1n);
                return _printLine_1(_plusSignPlusSign_2("	Error: ", _test));
              }, []),
            );
          }, ["index"]),
        );
        _totalTestCount = _plusSign_2(_totalTestCount, _testCount);
        _totalPassCount = _plusSign_2(_totalPassCount, _passCount);
        return _ifTrue_2(
          _greaterThanSign_2(_verboseLevel, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _printLine_1(
              _stringJoin_1([
                "	=> ",
                _passCount,
                " / ",
                _testCount,
                _if_3(
                  _greaterThanSign_2(_failCount, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _format_2(" (% Failures)", [_failCount]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return "";
                  }, []),
                ),
              ]),
            );
          }, []),
        );
      }, ["area"]),
    );
    return _printLine_1(
      _format_2("Total => % / %", [_totalPassCount, _totalTestCount]),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["@Url"], "TerseGuide", [[
  ["terseGuideSummary"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJVXJsKHNlbGYpLmZldGNoVGV4dC50aGVuIHsgOnRleHQgfAoJCQl0ZXh0LnRlcnNlR3VpZGVTdW1tYXJ5KG9wdGlvbnMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _then_2(
      _fetchText_1(_Url_1(_self)),
      sl.annotateFunction(function (_text) {
        /* Statements */
        return _terseGuideSummary_2(_text, _options);
      }, ["text"]),
    );
  }, ["self", "options"]),
]]);
