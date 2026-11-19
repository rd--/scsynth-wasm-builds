/*  Requires: DocumentationTest FileSystem Url  */

sl.extendTypeOrTraitWithMethod(
  "FilePath",
  "TerseReference",
  "terseProgramSummary",
  ["directoryName", "answerPredicate/1"],
  sl.annotateFunction(function (_directoryName, _answerPredicate_1) {
    sl.splArityCheck(
      _answerPredicate_1,
      1,
      "Block definition: _directoryName, _answerPredicate_1",
    ); /* Statements */
    let _testCount = 0n;
    let _passCount = 0n;
    let _errorCount = 0n;
    let _verboseLevel = 1n;
    _do_2(
      _select_2(
        _readDirectoryFileNames_1(_directoryName),
        sl.annotateFunction(function (_fileName) {
          /* Statements */
          return _equalsSign_2(_extension_1(_fileName), ".sp");
        }, ["fileName"]),
      ),
      sl.annotateFunction(function (_fileName) {
        /* Statements */
        let _fileText = _readTextFile_1(_fileName);
        let _programTexts = _takeWhile_2(
          _paragraphs_1(_fileText),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ampersand_2(
              _not_1(_beginsWith_2(_each, "/* Notes:")),
              sl.annotateFunction(function () {
                /* Statements */
                return _not_1(_beginsWith_2(_each, "# "));
              }, []),
            );
          }, ["each"]),
        );
        _ifTrue_2(
          _greaterThanSignEqualsSign_2(_verboseLevel, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _printLine_1([_fileName, _size_1(_programTexts)]);
          }, []),
        );
        return _do_2(
          _programTexts,
          sl.annotateFunction(function (_each) {
            /* Statements */
            _ifTrue_2(
              _greaterThanSignEqualsSign_2(_verboseLevel, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(_each);
              }, []),
            );
            let _result = _evaluate_2(_system, _each);
            _ifTrue_2(
              _greaterThanSignEqualsSign_2(_verboseLevel, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(_concisePrintString_1(_result));
              }, []),
            );
            _testCount = _plusSign_2(_testCount, 1n);
            return _if_3(
              _answerPredicate_1(_result),
              sl.annotateFunction(function () {
                /* Statements */
                return _passCount = _plusSign_2(_passCount, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(["FAIL", _each]);
              }, []),
            );
          }, ["each"]),
        );
      }, ["fileName"]),
    );
    return _printLine_1([_testCount, _passCount, _errorCount]);
  }, ["directoryName", "answerPredicate/1"]),
  "{ :directoryName :answerPredicate/1 |\n\t\tlet testCount = 0;\n\t\tlet passCount = 0;\n\t\tlet errorCount = 0;\n\t\tlet verboseLevel = 1;\n\t\tdirectoryName\n\t\t.readDirectoryFileNames\n\t\t.select { :fileName |\n\t\t\tfileName.extension = '.sp'\n\t\t}.do { :fileName |\n\t\t\tlet fileText = fileName.readTextFile;\n\t\t\tlet programTexts = fileText.paragraphs.takeWhile { :each |\n\t\t\t\teach.beginsWith('/* Notes:').not & {\n\t\t\t\t\teach.beginsWith('# ').not\n\t\t\t\t}\n\t\t\t};\n\t\t\t(verboseLevel >= 1).ifTrue {\n\t\t\t\t[fileName, programTexts.size].printLine\n\t\t\t};\n\t\t\tprogramTexts.do { :each |\n\t\t\t\t(verboseLevel >= 3).ifTrue {\n\t\t\t\t\teach.printLine\n\t\t\t\t};\n\t\t\t\tlet result = system.evaluate(each);\n\t\t\t\t(verboseLevel >= 2).ifTrue {\n\t\t\t\t\tresult.concisePrintString.printLine\n\t\t\t\t};\n\t\t\t\ttestCount := testCount + 1;\n\t\t\t\tresult.answerPredicate.if {\n\t\t\t\t\tpassCount := passCount + 1\n\t\t\t\t} {\n\t\t\t\t\t['FAIL', each].printLine\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t[testCount, passCount, errorCount].printLine\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "FilePath",
  "TerseReference",
  "terseReferenceSummary",
  ["directoryName", "options"],
  sl.annotateFunction(function (_directoryName, _options) {
    /* Statements */
    return _terseReferenceSummaryDo_4(
      _directoryName,
      _options,
      "Documentation Tests",
      _terseReferenceEntry_2,
    );
  }, ["directoryName", "options"]),
  "{ :directoryName :options |\n\t\tdirectoryName.terseReferenceSummaryDo(\n\t\t\toptions,\n\t\t\t'Documentation Tests',\n\t\t\tterseReferenceEntry/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "FilePath",
  "TerseReference",
  "terseReferenceSummaryDo",
  ["directoryName", "options", "testName", "aBlock/2"],
  sl.annotateFunction(
    function (_directoryName, _options, _testName, _aBlock_2) {
      sl.splArityCheck(
        _aBlock_2,
        2,
        "Block definition: _directoryName, _options, _testName, _aBlock_2",
      ); /* Statements */
      let _totalTestCount = 0n;
      let _totalPassCount = 0n;
      let _totalErrorCount = 0n;
      let _verboseLevel = _at_2(_options, "verboseLevel");
      let _fileNameList = _readDirectoryFileNames_2(
        _system,
        _absolutePathString_1(_directoryName),
      );
      let _helpFileNameList = _select_2(
        _sortByInPlace_2(_fileNameList, _precedes_2),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ampersand_2(
            _endsWith_2(_each, ".help.sl"),
            sl.annotateFunction(function () {
              /* Statements */
              return _matchesRegularExpression_2(
                _pathBaseName_1(_each),
                _at_2(_options, "pattern"),
              );
            }, []),
          );
        }, ["each"]),
      );
      let _textList = _readTextFileList_2(_system, _helpFileNameList);
      _withIndexDo_2(
        _textList,
        sl.annotateFunction(function (_text, _index) {
          /* Statements */
          let _fileName = _at_2(_helpFileNameList, _index);
          let _helpFile = _HelpFile_2(_fileUrl_1(_fileName), _text);
          _ifTrue_2(
            _greaterThanSign_2(_verboseLevel, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _printLine_1(
                _Tuple_1([_originName_1(_helpFile), _name_1(_helpFile)]),
              );
            }, []),
          );
          let __SplVar1 = _assertIsOfSize_2(_aBlock_2(_helpFile, _options), 3n);
          let _testCount = _at_2(__SplVar1, 1n);
          let _passCount = _at_2(__SplVar1, 2n);
          let _errorCount = _at_2(__SplVar1, 3n);
          _ifTrue_2(
            _greaterThanSign_2(_verboseLevel, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _printLine_1(
                _format_2("	Pass % of %", [_passCount, _testCount]),
              );
            }, []),
          );
          _totalTestCount = _plusSign_2(_totalTestCount, _testCount);
          _totalPassCount = _plusSign_2(_totalPassCount, _passCount);
          return _totalErrorCount = _plusSign_2(_totalErrorCount, _errorCount);
        }, ["text", "index"]),
      );
      return _printLine_1(
        _format_2("Terse Reference Summary: %: Pass % of % (% Error)", [
          _testName,
          _totalPassCount,
          _totalTestCount,
          _totalErrorCount,
        ]),
      );
    },
    ["directoryName", "options", "testName", "aBlock/2"],
  ),
  "{ :directoryName :options :testName :aBlock/2 |\n\t\tlet totalTestCount = 0;\n\t\tlet totalPassCount = 0;\n\t\tlet totalErrorCount = 0;\n\t\tlet verboseLevel = options['verboseLevel'];\n\t\tlet fileNameList = system.readDirectoryFileNames(directoryName.absolutePathString);\n\t\tlet helpFileNameList = fileNameList.sortBy!(precedes/2).select { :each |\n\t\t\teach.endsWith('.help.sl') & {\n\t\t\t\teach.pathBaseName.matchesRegularExpression(options['pattern'])\n\t\t\t}\n\t\t};\n\t\tlet textList = system.readTextFileList(helpFileNameList);\n\t\ttextList.withIndexDo { :text :index |\n\t\t\tlet fileName = helpFileNameList[index];\n\t\t\tlet helpFile = HelpFile(fileName.fileUrl, text);\n\t\t\t(verboseLevel > 0).ifTrue {\n\t\t\t\t(helpFile.originName, helpFile.name).printLine\n\t\t\t};\n\t\t\tlet [testCount, passCount, errorCount] = aBlock(helpFile, options);\n\t\t\t(verboseLevel > 0).ifTrue {\n\t\t\t\t'\tPass % of %'.format([passCount, testCount]).printLine\n\t\t\t};\n\t\t\ttotalTestCount := totalTestCount + testCount;\n\t\t\ttotalPassCount := totalPassCount + passCount;\n\t\t\ttotalErrorCount := totalErrorCount + errorCount\n\t\t};\n\t\t'Terse Reference Summary: %: Pass % of % (% Error)'.format(\n\t\t\t[\n\t\t\t\ttestName,\n\t\t\t\ttotalPassCount,\n\t\t\t\ttotalTestCount,\n\t\t\t\ttotalErrorCount\n\t\t\t]\n\t\t).printLine\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "FilePath",
  "TerseReference",
  "terseSuperColliderGraphSummary",
  ["directoryName", "options"],
  sl.annotateFunction(function (_directoryName, _options) {
    /* Statements */
    return _terseReferenceSummaryDo_4(
      _directoryName,
      _options,
      "SuperCollider Graph Tests",
      sl.annotateFunction(function (_helpFile, _options) {
        /* Statements */
        let _testCount = 0n;
        let _passCount = 0n;
        let _scGraphCodeBlocks = _codeBlocksWithKey_2(_helpFile, "syn");
        _ifFalse_2(
          _isEmpty_1(_scGraphCodeBlocks),
          sl.annotateFunction(function () {
            /* Statements */
            let _verboseLevel = _at_2(_options, "verboseLevel");
            _ifTrue_2(
              _greaterThanSign_2(_verboseLevel, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(_name_1(_helpFile));
              }, []),
            );
            return _do_2(
              _scGraphCodeBlocks,
              sl.annotateFunction(function (_x) {
                /* Statements */
                let _programText = _at_2(_x, "contents");
                let _result = _evaluate_2(_system, _programText);
                _testCount = _plusSign_2(_testCount, 1n);
                return _if_3(
                  _isOutputSignal_1(_result),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _passCount = _plusSign_2(_passCount, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _printLine_1(
                      _format_2("	FAIL: %s: %s", [
                        _name_1(_helpFile),
                        _programText,
                      ]),
                    );
                  }, []),
                );
              }, ["x"]),
            );
          }, []),
        );
        return [_testCount, _passCount, 0n];
      }, ["helpFile", "options"]),
    );
  }, ["directoryName", "options"]),
  "{ :directoryName :options |\n\t\tdirectoryName.terseReferenceSummaryDo(\n\t\t\toptions,\n\t\t\t'SuperCollider Graph Tests'\n\t\t) { :helpFile :options |\n\t\t\tlet testCount = 0;\n\t\t\tlet passCount = 0;\n\t\t\tlet scGraphCodeBlocks = helpFile.codeBlocksWithKey('syn');\n\t\t\tscGraphCodeBlocks.isEmpty.ifFalse {\n\t\t\t\tlet verboseLevel = options['verboseLevel'];\n\t\t\t\t(verboseLevel > 0).ifTrue {\n\t\t\t\t\thelpFile.name.printLine\n\t\t\t\t};\n\t\t\t\tscGraphCodeBlocks.do { :x |\n\t\t\t\t\tlet programText = x['contents'];\n\t\t\t\t\tlet result = system.evaluate(programText);\n\t\t\t\t\ttestCount := testCount + 1;\n\t\t\t\t\tresult.isOutputSignal.if {\n\t\t\t\t\t\tpassCount := passCount + 1\n\t\t\t\t\t} {\n\t\t\t\t\t\t'\tFAIL: %s: %s'.format(\n\t\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\thelpFile.name,\n\t\t\t\t\t\t\t\tprogramText\n\t\t\t\t\t\t\t]\n\t\t\t\t\t\t).printLine\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\t[testCount, passCount, 0]\n\t\t}\n\t}",
);
