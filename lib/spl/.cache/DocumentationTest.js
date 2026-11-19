sl.addType(
  false,
  "DocumentationTest",
  "DocumentationTest",
  ["@Object", "@Store", "@Equal"],
  ["prefix", "program", "expectedAnswer"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DocumentationTest",
);

sl.copyTraitMethodsToType(
  "@Store",
  "DocumentationTest",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "DocumentationTest",
);

sl.addMethodToExistingType(
  "DocumentationTest",
  "DocumentationTest",
  "evaluate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _result = _ifError_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _evaluate_2(_system, _format_1(_self));
      }, []),
      sl.annotateFunction(function (_err) {
        /* Statements */
        _printLine_1(["DocumentationTest>>evaluate", _err]);
        return false;
      }, ["err"]),
    );
    return _if_3(
      _isPromise_1(_result),
      sl.annotateFunction(function () {
        /* Statements */
        _then_2(
          _result,
          sl.annotateFunction(function (_deferredResult) {
            /* Statements */
            return _ifFalse_2(
              _deferredResult,
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1([
                  "Error: Deferred test failed",
                  _unlines_1(_program_1(_self)),
                ]);
              }, []),
            );
          }, ["deferredResult"]),
        );
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _result;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet result = {\n\t\t\tsystem.evaluate(self.format)\n\t\t}.ifError { :err |\n\t\t\t['DocumentationTest>>evaluate', err].printLine;\n\t\t\tfalse\n\t\t};\n\t\tresult.isPromise.if {\n\t\t\tresult.then { :deferredResult |\n\t\t\t\tdeferredResult.ifFalse {\n\t\t\t\t\t['Error: Deferred test failed', self.program.unlines].printLine\n\t\t\t\t}\n\t\t\t};\n\t\t\ttrue\n\t\t} {\n\t\t\tresult\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "DocumentationTest",
  "DocumentationTest",
  "format",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_prefix_1(_self), ">>>"),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("% ~ (%)", [
          _unwords_1(_program_1(_self)),
          _unwords_1(_expectedAnswer_1(_self)),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_prefix_1(_self), ">>"),
          sl.annotateFunction(function () {
            /* Statements */
            return _format_2(
              "{ % }.nullaryApply.displayString.equalIgnoringExtraWhitespace(%.utf8String)",
              [
                _unwords_1(_program_1(_self)),
                _storeString_1(
                  _utf8ByteArray_1(
                    _trim_1(_unlines_1(_expectedAnswer_1(_self))),
                  ),
                ),
              ],
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_self, "format: unknown prefix", [
              _prefix_1(_self),
            ]);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.prefix = '>>>').if {\n\t\t\t'% ~ (%)'.format(\n\t\t\t\t[\n\t\t\t\t\tself.program.unwords,\n\t\t\t\t\tself.expectedAnswer.unwords\n\t\t\t\t]\n\t\t\t)\n\t\t} {\n\t\t\t(self.prefix = '>>').if {\n\t\t\t\t'{ % }.nullaryApply.displayString.equalIgnoringExtraWhitespace(%.utf8String)'.format(\n\t\t\t\t\t[\n\t\t\t\t\t\tself.program.unwords,\n\t\t\t\t\t\tself.expectedAnswer.unlines.trim.utf8ByteArray.storeString\n\t\t\t\t\t]\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tself.error('format: unknown prefix', [self.prefix])\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DocumentationTest",
  "extractDocumentationTests",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _inBlock = false;
    let _block = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_currentLine) {
        /* Statements */
        _ifTrue_2(
          _ampersand_2(
            _beginsWithAny_2(_currentLine, [">> ", ">>> "]),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(_inBlock);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _inBlock = true;
          }, []),
        );
        _ifTrue_2(
          _ampersand_2(
            _verticalLine_2(
              _isEmpty_1(_currentLine),
              sl.annotateFunction(function () {
                /* Statements */
                return _isCodeFence_1(_currentLine);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _inBlock;
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _parseDocumentationTest_1(_block));
            _removeAllInPlace_1(_block);
            return _inBlock = false;
          }, []),
        );
        return _ifTrue_2(
          _inBlock,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_block, _currentLine);
          }, []),
        );
      }, ["currentLine"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet inBlock = false;\n\t\tlet block = [];\n\t\tself.do { :currentLine |\n\t\t\t(\n\t\t\t\tcurrentLine.beginsWithAny(\n\t\t\t\t\t['>> ', '>>> ']\n\t\t\t\t) & {\n\t\t\t\t\tinBlock.not\n\t\t\t\t}\n\t\t\t).ifTrue {\n\t\t\t\tinBlock := true\n\t\t\t};\n\t\t\t(\n\t\t\t\t(\n\t\t\t\t\tcurrentLine.isEmpty | {\n\t\t\t\t\t\tcurrentLine.isCodeFence\n\t\t\t\t\t}\n\t\t\t\t) & {\n\t\t\t\t\tinBlock\n\t\t\t\t}\n\t\t\t).ifTrue {\n\t\t\t\tanswer.add!(block.parseDocumentationTest);\n\t\t\t\tblock.removeAll!;\n\t\t\t\tinBlock := false\n\t\t\t};\n\t\t\tinBlock.ifTrue {\n\t\t\t\tblock.add!(currentLine)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DocumentationTest",
  "parseDocumentationTest",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _prefix = _match_2(_RegularExpression_1(">+"), _at_2(_self, 1n));
    let _program = _collect_2(
      _select_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _beginsWith_2(_each, _prefix);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _drop_2(_each, _plusSign_2(_size_1(_prefix), 1n));
      }, ["each"]),
    );
    let _expectedAnswer = _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _beginsWith_2(_each, _prefix);
      }, ["each"]),
    );
    return _DocumentationTest_3(_prefix, _program, _expectedAnswer);
  }, ["self"]),
  "{ :self |\n\t\tlet prefix = RegularExpression('>+').match(self[1]);\n\t\tlet program = self.select { :each |\n\t\t\teach.beginsWith(prefix)\n\t\t}.collect { :each |\n\t\t\teach.drop(prefix.size + 1)\n\t\t};\n\t\tlet expectedAnswer = self.reject { :each |\n\t\t\teach.beginsWith(prefix)\n\t\t};\n\t\tDocumentationTest(prefix, program, expectedAnswer)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DocumentationTest",
  "DocumentationTest",
  ["prefix", "program", "expectedAnswer"],
  sl.annotateFunction(function (_prefix, _program, _expectedAnswer) {
    /* Statements */
    return _initializeSlots_4(
      _newDocumentationTest_0(),
      _prefix,
      _program,
      _expectedAnswer,
    );
  }, ["prefix", "program", "expectedAnswer"]),
  "{ :prefix :program :expectedAnswer |\n\t\tnewDocumentationTest().initializeSlots(prefix, program, expectedAnswer)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "DocumentationTest",
  "isDocumentationTestString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beginsWith_2(_self, ">>");
  }, ["self"]),
  "{ :self |\n\t\tself.beginsWith('>>')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "DocumentationTest",
  "isSimilar",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _then_2(
      _self,
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _tilde_2(_answer, _operand);
      }, ["answer"]),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.then { :answer |\n\t\t\tanswer ~ operand\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "DocumentationTest",
  "tilde",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _then_2(
      _self,
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _tilde_2(_answer, _operand);
      }, ["answer"]),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.then { :answer |\n\t\t\tanswer ~ operand\n\t\t}\n\t}",
);
