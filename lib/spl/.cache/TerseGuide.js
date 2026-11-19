/*  Requires: Url  */

sl.extendTypeOrTraitWithMethod(
  "String",
  "TerseGuide",
  "terseGuideSummary",
  ["self", "options"],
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
  "{ :self :options |\n\t\tlet totalTestCount = 0;\n\t\tlet totalPassCount = 0;\n\t\tlet areas = self.paragraphs;\n\t\tlet verboseLevel = options.at('verboseLevel');\n\t\t'Terse Guide Summary: Areas = %'.format([areas.size]).printLine;\n\t\tareas.do { :area |\n\t\t\tlet entries = area.lines.reject { :line |\n\t\t\t\tline.isEmpty | {\n\t\t\t\t\tline = '```'\n\t\t\t\t}\n\t\t\t};\n\t\t\tlet testCount = entries.size - 1;\n\t\t\tlet failCount = 0;\n\t\t\tlet passCount = 0;\n\t\t\t(verboseLevel > 0).ifTrue {\n\t\t\t\tentries[1].printLine\n\t\t\t};\n\t\t\t2.toCollect(testCount + 1) { :index |\n\t\t\t\tlet test = entries[index];\n\t\t\t\t(verboseLevel > 1).ifTrue {\n\t\t\t\t\ttest.printLine\n\t\t\t\t};\n\t\t\t\t(system.evaluate(test) = true).if {\n\t\t\t\t\tpassCount := passCount + 1\n\t\t\t\t} {\n\t\t\t\t\tfailCount := failCount + 1;\n\t\t\t\t\t('\tError: ' ++ test).printLine\n\t\t\t\t}\n\t\t\t};\n\t\t\ttotalTestCount := totalTestCount + testCount;\n\t\t\ttotalPassCount := totalPassCount + passCount;\n\t\t\t(verboseLevel > 0).ifTrue {\n\t\t\t\t[\n\t\t\t\t\t'\t=> ',\n\t\t\t\t\tpassCount, ' / ', testCount,\n\t\t\t\t\t(failCount > 0).if {\n\t\t\t\t\t\t' (% Failures)'.format([failCount])\n\t\t\t\t\t} {\n\t\t\t\t\t\t''\n\t\t\t\t\t}\n\t\t\t\t].stringJoin.printLine\n\t\t\t}\n\t\t};\n\t\t'Total => % / %'.format([totalPassCount, totalTestCount]).printLine\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Url",
  "TerseGuide",
  "terseGuideSummary",
  ["self", "options"],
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
  "{ :self :options |\n\t\tUrl(self).fetchText.then { :text |\n\t\t\ttext.terseGuideSummary(options)\n\t\t}\n\t}",
);
