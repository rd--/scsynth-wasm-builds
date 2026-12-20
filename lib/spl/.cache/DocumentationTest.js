_declareType_6(
  "DocumentationTest",
  false,
  "DocumentationTest",
  ["@Object", "@Store", "@Equal"],
  ["prefix", "program", "expectedAnswer"],
  "String",
);
_declareMethodList_3(["DocumentationTest"], "DocumentationTest", [[
  ["evaluate"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJlc3VsdCA9IHsKCQkJc3lzdGVtLmV2YWx1YXRlKHNlbGYuZm9ybWF0KQoJCX0uaWZFcnJvciB7IDplcnIgfAoJCQlbJ0RvY3VtZW50YXRpb25UZXN0Pj5ldmFsdWF0ZScsIGVycl0ucHJpbnRMaW5lOwoJCQlmYWxzZQoJCX07CgkJcmVzdWx0LmlzUHJvbWlzZS5pZiB7CgkJCXJlc3VsdC50aGVuIHsgOmRlZmVycmVkUmVzdWx0IHwKCQkJCWRlZmVycmVkUmVzdWx0LmlmRmFsc2UgewoJCQkJCVsnRXJyb3I6IERlZmVycmVkIHRlc3QgZmFpbGVkJywgc2VsZi5wcm9ncmFtLnVubGluZXNdLnByaW50TGluZQoJCQkJfQoJCQl9OwoJCQl0cnVlCgkJfSB7CgkJCXJlc3VsdAoJCX0KCX0=",
  function (_self) {
    let _result = _ifError_2(function () {
      return _evaluate_2(_system, _format_1(_self));
    }, function (_err) {
      _printLine_1(["DocumentationTest>>evaluate", _err]);
      return false;
    });
    return _if_3(_isPromise_1(_result), function () {
      _then_2(_result, function (_deferredResult) {
        return _ifFalse_2(_deferredResult, function () {
          return _printLine_1([
            "Error: Deferred test failed",
            _unlines_1(_program_1(_self)),
          ]);
        });
      });
      return true;
    }, function () {
      return _result;
    });
  },
], [
  ["format"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucHJlZml4ID0gJz4+PicpLmlmIHsKCQkJJyUgfiAoJSknLmZvcm1hdCgKCQkJCVsKCQkJCQlzZWxmLnByb2dyYW0udW53b3JkcywKCQkJCQlzZWxmLmV4cGVjdGVkQW5zd2VyLnVud29yZHMKCQkJCV0KCQkJKQoJCX0gewoJCQkoc2VsZi5wcmVmaXggPSAnPj4nKS5pZiB7CgkJCQkneyAlIH0ubnVsbGFyeUFwcGx5LmRpc3BsYXlTdHJpbmcuZXF1YWxJZ25vcmluZ0V4dHJhV2hpdGVzcGFjZSglLnV0ZjhTdHJpbmcpJy5mb3JtYXQoCgkJCQkJWwoJCQkJCQlzZWxmLnByb2dyYW0udW53b3JkcywKCQkJCQkJc2VsZi5leHBlY3RlZEFuc3dlci51bmxpbmVzLnRyaW0udXRmOEJ5dGVBcnJheS5zdG9yZVN0cmluZwoJCQkJCV0KCQkJCSkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdmb3JtYXQ6IHVua25vd24gcHJlZml4JywgW3NlbGYucHJlZml4XSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_prefix_1(_self), ">>>"), function () {
      return _format_2("% ~ (%)", [
        _unwords_1(_program_1(_self)),
        _unwords_1(_expectedAnswer_1(_self)),
      ]);
    }, function () {
      return _if_3(_equalsSign_2(_prefix_1(_self), ">>"), function () {
        return _format_2(
          "{ % }.nullaryApply.displayString.equalIgnoringExtraWhitespace(%.utf8String)",
          [
            _unwords_1(_program_1(_self)),
            _storeString_1(
              _utf8ByteArray_1(_trim_1(_unlines_1(_expectedAnswer_1(_self)))),
            ),
          ],
        );
      }, function () {
        return _error_3(_self, "format: unknown prefix", [_prefix_1(_self)]);
      });
    });
  },
]]);
_declareMethodList_3(["List"], "DocumentationTest", [[
  ["extractDocumentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpbkJsb2NrID0gZmFsc2U7CgkJbGV0IGJsb2NrID0gW107CgkJc2VsZi5kbyB7IDpjdXJyZW50TGluZSB8CgkJCSgKCQkJCWN1cnJlbnRMaW5lLmJlZ2luc1dpdGhBbnkoCgkJCQkJWyc+PiAnLCAnPj4+ICddCgkJCQkpICYgewoJCQkJCWluQmxvY2subm90CgkJCQl9CgkJCSkuaWZUcnVlIHsKCQkJCWluQmxvY2sgOj0gdHJ1ZQoJCQl9OwoJCQkoCgkJCQkoCgkJCQkJY3VycmVudExpbmUuaXNFbXB0eSB8IHsKCQkJCQkJY3VycmVudExpbmUuaXNDb2RlRmVuY2UKCQkJCQl9CgkJCQkpICYgewoJCQkJCWluQmxvY2sKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoYmxvY2sucGFyc2VEb2N1bWVudGF0aW9uVGVzdCk7CgkJCQlibG9jay5yZW1vdmVBbGwhOwoJCQkJaW5CbG9jayA6PSBmYWxzZQoJCQl9OwoJCQlpbkJsb2NrLmlmVHJ1ZSB7CgkJCQlibG9jay5hZGQhKGN1cnJlbnRMaW5lKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    let _inBlock = false;
    let _block = [];
    _do_2(_self, function (_currentLine) {
      _ifTrue_2(
        _ampersand_2(
          _beginsWithAny_2(_currentLine, [">> ", ">>> "]),
          function () {
            return _not_1(_inBlock);
          },
        ),
        function () {
          return _inBlock = true;
        },
      );
      _ifTrue_2(
        _ampersand_2(
          _verticalLine_2(_isEmpty_1(_currentLine), function () {
            return _isCodeFence_1(_currentLine);
          }),
          function () {
            return _inBlock;
          },
        ),
        function () {
          _addInPlace_2(_answer, _parseDocumentationTest_1(_block));
          _removeAllInPlace_1(_block);
          return _inBlock = false;
        },
      );
      return _ifTrue_2(_inBlock, function () {
        return _addInPlace_2(_block, _currentLine);
      });
    });
    return _answer;
  },
], [
  ["parseDocumentationTest"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByZWZpeCA9IFJlZ3VsYXJFeHByZXNzaW9uKCc+KycpLm1hdGNoKHNlbGZbMV0pOwoJCWxldCBwcm9ncmFtID0gc2VsZi5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guYmVnaW5zV2l0aChwcmVmaXgpCgkJfS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmRyb3AocHJlZml4LnNpemUgKyAxKQoJCX07CgkJbGV0IGV4cGVjdGVkQW5zd2VyID0gc2VsZi5yZWplY3QgeyA6ZWFjaCB8CgkJCWVhY2guYmVnaW5zV2l0aChwcmVmaXgpCgkJfTsKCQlEb2N1bWVudGF0aW9uVGVzdChwcmVmaXgsIHByb2dyYW0sIGV4cGVjdGVkQW5zd2VyKQoJfQ==",
  function (_self) {
    let _prefix = _match_2(_RegularExpression_1(">+"), _at_2(_self, 1n));
    let _program = _collect_2(
      _select_2(_self, function (_each) {
        return _beginsWith_2(_each, _prefix);
      }),
      function (_each) {
        return _drop_2(_each, _plusSign_2(_size_1(_prefix), 1n));
      },
    );
    let _expectedAnswer = _reject_2(_self, function (_each) {
      return _beginsWith_2(_each, _prefix);
    });
    return _DocumentationTest_3(_prefix, _program, _expectedAnswer);
  },
]]);
_declareMethodList_3(["String"], "DocumentationTest", [[
  ["DocumentationTest"],
  ["prefix", "program", "expectedAnswer"],
  "eyA6cHJlZml4IDpwcm9ncmFtIDpleHBlY3RlZEFuc3dlciB8CgkJdW5jaGVja2VkRG9jdW1lbnRhdGlvblRlc3QocHJlZml4LCBwcm9ncmFtLCBleHBlY3RlZEFuc3dlcikKCX0=",
  function (_prefix, _program, _expectedAnswer) {
    return _uncheckedDocumentationTest_3(_prefix, _program, _expectedAnswer);
  },
], [
  ["isDocumentationTestString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCc+PicpCgl9",
  function (_self) {
    return _beginsWith_2(_self, ">>");
  },
]]);
_declareMethodList_3(["Promise"], "DocumentationTest", [[
  ["isSimilar", "tilde"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi50aGVuIHsgOmFuc3dlciB8CgkJCWFuc3dlciB+IG9wZXJhbmQKCQl9Cgl9",
  function (_self, _operand) {
    return _then_2(_self, function (_answer) {
      return _tilde_2(_answer, _operand);
    });
  },
]]);
