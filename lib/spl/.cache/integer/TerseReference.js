/*  Requires: DocumentationTest FileSystem Url  */

_declareMethodList_3(["FilePath"], "TerseReference", [[
  ["terseProgramSummary"],
  ["directoryName", "answerPredicate/1"],
  "eyA6ZGlyZWN0b3J5TmFtZSA6YW5zd2VyUHJlZGljYXRlLzEgfAoJCWxldCB0ZXN0Q291bnQgPSAwOwoJCWxldCBwYXNzQ291bnQgPSAwOwoJCWxldCBlcnJvckNvdW50ID0gMDsKCQlsZXQgdmVyYm9zZUxldmVsID0gMTsKCQlkaXJlY3RvcnlOYW1lCgkJLnJlYWREaXJlY3RvcnlGaWxlTmFtZXMKCQkuc2VsZWN0IHsgOmZpbGVOYW1lIHwKCQkJZmlsZU5hbWUuZXh0ZW5zaW9uID0gJy5zcCcKCQl9LmRvIHsgOmZpbGVOYW1lIHwKCQkJbGV0IGZpbGVUZXh0ID0gZmlsZU5hbWUucmVhZFRleHRGaWxlOwoJCQlsZXQgcHJvZ3JhbVRleHRzID0gZmlsZVRleHQucGFyYWdyYXBocy50YWtlV2hpbGUgeyA6ZWFjaCB8CgkJCQllYWNoLmJlZ2luc1dpdGgoJy8qIE5vdGVzOicpLm5vdCAmIHsKCQkJCQllYWNoLmJlZ2luc1dpdGgoJyMgJykubm90CgkJCQl9CgkJCX07CgkJCSh2ZXJib3NlTGV2ZWwgPj0gMSkuaWZUcnVlIHsKCQkJCVtmaWxlTmFtZSwgcHJvZ3JhbVRleHRzLnNpemVdLnByaW50TGluZQoJCQl9OwoJCQlwcm9ncmFtVGV4dHMuZG8geyA6ZWFjaCB8CgkJCQkodmVyYm9zZUxldmVsID49IDMpLmlmVHJ1ZSB7CgkJCQkJZWFjaC5wcmludExpbmUKCQkJCX07CgkJCQlsZXQgcmVzdWx0ID0gc3lzdGVtLmV2YWx1YXRlKGVhY2gpOwoJCQkJKHZlcmJvc2VMZXZlbCA+PSAyKS5pZlRydWUgewoJCQkJCXJlc3VsdC5jb25jaXNlUHJpbnRTdHJpbmcucHJpbnRMaW5lCgkJCQl9OwoJCQkJdGVzdENvdW50IDo9IHRlc3RDb3VudCArIDE7CgkJCQlyZXN1bHQuYW5zd2VyUHJlZGljYXRlLmlmIHsKCQkJCQlwYXNzQ291bnQgOj0gcGFzc0NvdW50ICsgMQoJCQkJfSB7CgkJCQkJWydGQUlMJywgZWFjaF0ucHJpbnRMaW5lCgkJCQl9CgkJCX0KCQl9OwoJCVt0ZXN0Q291bnQsIHBhc3NDb3VudCwgZXJyb3JDb3VudF0ucHJpbnRMaW5lCgl9",
  sl.annotateFunction(function (_directoryName, _answerPredicate_1) {
    sl.splArityCheck(
      _answerPredicate_1,
      1,
      "Function definition: _directoryName, _answerPredicate_1",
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
], [
  ["terseReferenceSummary"],
  ["directoryName", "options"],
  "eyA6ZGlyZWN0b3J5TmFtZSA6b3B0aW9ucyB8CgkJZGlyZWN0b3J5TmFtZS50ZXJzZVJlZmVyZW5jZVN1bW1hcnlEbygKCQkJb3B0aW9ucywKCQkJJ0RvY3VtZW50YXRpb24gVGVzdHMnLAoJCQl0ZXJzZVJlZmVyZW5jZUVudHJ5LzIKCQkpCgl9",
  sl.annotateFunction(function (_directoryName, _options) {
    /* Statements */
    return _terseReferenceSummaryDo_4(
      _directoryName,
      _options,
      "Documentation Tests",
      _terseReferenceEntry_2,
    );
  }, ["directoryName", "options"]),
], [
  ["terseReferenceSummaryDo"],
  ["directoryName", "options", "testName", "aFunction/2"],
  "eyA6ZGlyZWN0b3J5TmFtZSA6b3B0aW9ucyA6dGVzdE5hbWUgOmFGdW5jdGlvbi8yIHwKCQlsZXQgdG90YWxUZXN0Q291bnQgPSAwOwoJCWxldCB0b3RhbFBhc3NDb3VudCA9IDA7CgkJbGV0IHRvdGFsRXJyb3JDb3VudCA9IDA7CgkJbGV0IHZlcmJvc2VMZXZlbCA9IG9wdGlvbnNbJ3ZlcmJvc2VMZXZlbCddOwoJCWxldCBmaWxlTmFtZUxpc3QgPSBzeXN0ZW0ucmVhZERpcmVjdG9yeUZpbGVOYW1lcyhkaXJlY3RvcnlOYW1lLmFic29sdXRlUGF0aFN0cmluZyk7CgkJbGV0IGhlbHBGaWxlTmFtZUxpc3QgPSBmaWxlTmFtZUxpc3Quc29ydEJ5IShwcmVjZWRlcy8yKS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guZW5kc1dpdGgoJy5oZWxwLnNsJykgJiB7CgkJCQllYWNoLnBhdGhCYXNlTmFtZS5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24ob3B0aW9uc1sncGF0dGVybiddKQoJCQl9CgkJfTsKCQlsZXQgdGV4dExpc3QgPSBzeXN0ZW0ucmVhZFRleHRGaWxlTGlzdChoZWxwRmlsZU5hbWVMaXN0KTsKCQl0ZXh0TGlzdC53aXRoSW5kZXhEbyB7IDp0ZXh0IDppbmRleCB8CgkJCWxldCBmaWxlTmFtZSA9IGhlbHBGaWxlTmFtZUxpc3RbaW5kZXhdOwoJCQlsZXQgaGVscEZpbGUgPSBIZWxwRmlsZShmaWxlTmFtZS5maWxlVXJsLCB0ZXh0KTsKCQkJKHZlcmJvc2VMZXZlbCA+IDApLmlmVHJ1ZSB7CgkJCQkoaGVscEZpbGUub3JpZ2luTmFtZSwgaGVscEZpbGUubmFtZSkucHJpbnRMaW5lCgkJCX07CgkJCWxldCBbdGVzdENvdW50LCBwYXNzQ291bnQsIGVycm9yQ291bnRdID0gYUZ1bmN0aW9uKGhlbHBGaWxlLCBvcHRpb25zKTsKCQkJKHZlcmJvc2VMZXZlbCA+IDApLmlmVHJ1ZSB7CgkJCQknCVBhc3MgJSBvZiAlJy5mb3JtYXQoW3Bhc3NDb3VudCwgdGVzdENvdW50XSkucHJpbnRMaW5lCgkJCX07CgkJCXRvdGFsVGVzdENvdW50IDo9IHRvdGFsVGVzdENvdW50ICsgdGVzdENvdW50OwoJCQl0b3RhbFBhc3NDb3VudCA6PSB0b3RhbFBhc3NDb3VudCArIHBhc3NDb3VudDsKCQkJdG90YWxFcnJvckNvdW50IDo9IHRvdGFsRXJyb3JDb3VudCArIGVycm9yQ291bnQKCQl9OwoJCSdUZXJzZSBSZWZlcmVuY2UgU3VtbWFyeTogJTogUGFzcyAlIG9mICUgKCUgRXJyb3IpJy5mb3JtYXQoCgkJCVsKCQkJCXRlc3ROYW1lLAoJCQkJdG90YWxQYXNzQ291bnQsCgkJCQl0b3RhbFRlc3RDb3VudCwKCQkJCXRvdGFsRXJyb3JDb3VudAoJCQldCgkJKS5wcmludExpbmUKCX0=",
  sl.annotateFunction(
    function (_directoryName, _options, _testName, _aFunction_2) {
      sl.splArityCheck(
        _aFunction_2,
        2,
        "Function definition: _directoryName, _options, _testName, _aFunction_2",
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
          let __SplVar1 = _assertIsOfSize_2(
            _aFunction_2(_helpFile, _options),
            3n,
          );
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
    ["directoryName", "options", "testName", "aFunction/2"],
  ),
], [
  ["terseSuperColliderGraphSummary"],
  ["directoryName", "options"],
  "eyA6ZGlyZWN0b3J5TmFtZSA6b3B0aW9ucyB8CgkJZGlyZWN0b3J5TmFtZS50ZXJzZVJlZmVyZW5jZVN1bW1hcnlEbygKCQkJb3B0aW9ucywKCQkJJ1N1cGVyQ29sbGlkZXIgR3JhcGggVGVzdHMnCgkJKSB7IDpoZWxwRmlsZSA6b3B0aW9ucyB8CgkJCWxldCB0ZXN0Q291bnQgPSAwOwoJCQlsZXQgcGFzc0NvdW50ID0gMDsKCQkJbGV0IHNjR3JhcGhDb2RlQmxvY2tzID0gaGVscEZpbGUuY29kZUJsb2Nrc1dpdGhLZXkoJ3N5bicpOwoJCQlzY0dyYXBoQ29kZUJsb2Nrcy5pc0VtcHR5LmlmRmFsc2UgewoJCQkJbGV0IHZlcmJvc2VMZXZlbCA9IG9wdGlvbnNbJ3ZlcmJvc2VMZXZlbCddOwoJCQkJKHZlcmJvc2VMZXZlbCA+IDApLmlmVHJ1ZSB7CgkJCQkJaGVscEZpbGUubmFtZS5wcmludExpbmUKCQkJCX07CgkJCQlzY0dyYXBoQ29kZUJsb2Nrcy5kbyB7IDp4IHwKCQkJCQlsZXQgcHJvZ3JhbVRleHQgPSB4Wydjb250ZW50cyddOwoJCQkJCWxldCByZXN1bHQgPSBzeXN0ZW0uZXZhbHVhdGUocHJvZ3JhbVRleHQpOwoJCQkJCXRlc3RDb3VudCA6PSB0ZXN0Q291bnQgKyAxOwoJCQkJCXJlc3VsdC5pc091dHB1dFNpZ25hbC5pZiB7CgkJCQkJCXBhc3NDb3VudCA6PSBwYXNzQ291bnQgKyAxCgkJCQkJfSB7CgkJCQkJCScJRkFJTDogJXM6ICVzJy5mb3JtYXQoCgkJCQkJCQlbCgkJCQkJCQkJaGVscEZpbGUubmFtZSwKCQkJCQkJCQlwcm9ncmFtVGV4dAoJCQkJCQkJXQoJCQkJCQkpLnByaW50TGluZQoJCQkJCX0KCQkJCX0KCQkJfTsKCQkJW3Rlc3RDb3VudCwgcGFzc0NvdW50LCAwXQoJCX0KCX0=",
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
]]);
