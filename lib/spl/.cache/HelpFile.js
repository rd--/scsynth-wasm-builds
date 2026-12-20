/*  Requires: Cache  */

_declareMethodList_3(["Record"], "HelpFile", [[
  ["codeBlockImageIdentifier"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQljb2RlQmxvY2tbJ2F0dHJpYnV0ZXMnXVtjb2RlQmxvY2suY29kZUJsb2NrSW1hZ2VUeXBlXQoJfQ==",
  function (_codeBlock) {
    return _at_2(
      _at_2(_codeBlock, "attributes"),
      _codeBlockImageType_1(_codeBlock),
    );
  },
], [
  ["codeBlockImageType"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQlsZXQgYXR0cmlidXRlcyA9IGNvZGVCbG9ja1snYXR0cmlidXRlcyddOwoJCVsncG5nJyAnc3ZnJ10uZGV0ZWN0IHsgOmVhY2ggfAoJCQlhdHRyaWJ1dGVzLmluY2x1ZGVzS2V5KGVhY2gpCgkJfQoJfQ==",
  function (_codeBlock) {
    let _attributes = _at_2(_codeBlock, "attributes");
    return _detect_2(["png", "svg"], function (_each) {
      return _includesKey_2(_attributes, _each);
    });
  },
], [
  ["codeBlockIsImage"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQlsZXQgYXR0cmlidXRlcyA9IGNvZGVCbG9ja1snYXR0cmlidXRlcyddOwoJCVsncG5nJyAnc3ZnJ10uYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJYXR0cmlidXRlcy5pbmNsdWRlc0tleShlYWNoKQoJCX0KCX0=",
  function (_codeBlock) {
    let _attributes = _at_2(_codeBlock, "attributes");
    return _anySatisfy_2(["png", "svg"], function (_each) {
      return _includesKey_2(_attributes, _each);
    });
  },
]]);
_declareType_6("HelpFile", false, "HelpFile", ["@Object", "@Equal", "@Cache"], [
  "origin",
  "source",
  "cache",
], null);
_declareMethodList_3(["HelpFile"], "HelpFile", [[
  ["categories"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnQ2F0ZWdvcmllczogJykKCX0=",
  function (_self) {
    return _readCommaSeparatedField_2(_self, "Categories: ");
  },
], [
  ["codeBlockImageFileName"],
  ["self", "codeBlock"],
  "eyA6c2VsZiA6Y29kZUJsb2NrIHwKCQlzeXN0ZW0uc3BsRmlsZU5hbWUoCgkJCSdIZWxwL0ltYWdlLyUtJS4lJy5mb3JtYXQoCgkJCQlbCgkJCQkJc2VsZi5vcmlnaW5OYW1lLAoJCQkJCWNvZGVCbG9jay5jb2RlQmxvY2tJbWFnZUlkZW50aWZpZXIsCgkJCQkJY29kZUJsb2NrLmNvZGVCbG9ja0ltYWdlVHlwZQoJCQkJXQoJCQkpCgkJKQoJfQ==",
  function (_self, _codeBlock) {
    return _splFileName_2(
      _system,
      _format_2("Help/Image/%-%.%", [
        _originName_1(_self),
        _codeBlockImageIdentifier_1(_codeBlock),
        _codeBlockImageType_1(_codeBlock),
      ]),
    );
  },
], [
  ["codeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvZGVCbG9ja3MnKSB7CgkJCXNlbGYubWFya2Rvd24uY29kZUJsb2Nrcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJbGV0IGluZm9ybWF0aW9uID0gZWFjaFsnaW5mb3JtYXRpb24nXTsKCQkJCWluZm9ybWF0aW9uLmlzRW1wdHkuaWYgewoJCQkJCWVhY2hbJ2F0dHJpYnV0ZXMnXSA6PSBSZWNvcmQoKQoJCQkJfSB7CgkJCQkJZWFjaFsnYXR0cmlidXRlcyddIDo9IGluZm9ybWF0aW9uLnBhcnNlVW5xdW90ZWRBdHRyaWJ1dGVMaXN0CgkJCQl9OwoJCQkJZWFjaAoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "codeBlocks", function () {
      return _collect_2(_codeBlocks_1(_markdown_1(_self)), function (_each) {
        let _information = _at_2(_each, "information");
        _if_3(_isEmpty_1(_information), function () {
          return _putInPlace_3(_each, "attributes", _Record_0());
        }, function () {
          return _putInPlace_3(
            _each,
            "attributes",
            _parseUnquotedAttributeList_1(_information),
          );
        });
        return _each;
      });
    });
  },
], [
  ["codeBlocksWithAttribute"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJc2VsZi5jb2RlQmxvY2tzLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsnYXR0cmlidXRlcyddLmluY2x1ZGVzQXNzb2NpYXRpb24oa2V5IC0+IHZhbHVlKQoJCX0KCX0=",
  function (_self, _key, _value) {
    return _select_2(_codeBlocks_1(_self), function (_each) {
      return _includesAssociation_2(
        _at_2(_each, "attributes"),
        _hyphenMinusGreaterThanSign_2(_key, _value),
      );
    });
  },
], [
  ["codeBlocksWithKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmNvZGVCbG9ja3Muc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoWydhdHRyaWJ1dGVzJ10uaW5jbHVkZXNLZXkoa2V5KQoJCX0KCX0=",
  function (_self, _key) {
    return _select_2(_codeBlocks_1(_self), function (_each) {
      return _includesKey_2(_at_2(_each, "attributes"), _key);
    });
  },
], [
  ["definitionCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzV2l0aEtleSgnZGVmaW5pdGlvbicpCgl9",
  function (_self) {
    return _codeBlocksWithKey_2(_self, "definition");
  },
], [
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluZGV4ID0gM0w7CgkJc2VsZi5oYXNTaWduYXR1cmVzLmlmVHJ1ZSB7CgkJCWluZGV4IDo9IGluZGV4ICsgc2VsZi5zaWduYXR1cmVzLnNpemUgKyAxTAoJCX07CgkJc2VsZi5wYXJhZ3JhcGhGcm9tKGluZGV4KQoJfQ==",
  function (_self) {
    let _index = 3n;
    _ifTrue_2(_hasSignatures_1(_self), function () {
      return _index = _plusSign_2(
        _plusSign_2(_index, _size_1(_signatures_1(_self))),
        1n,
      );
    });
    return _paragraphFrom_2(_self, _index);
  },
], [
  ["documentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2RvY3VtZW50YXRpb25UZXN0cycpIHsKCQkJc2VsZi5saW5lcy5leHRyYWN0RG9jdW1lbnRhdGlvblRlc3RzCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "documentationTests", function () {
      return _extractDocumentationTests_1(_lines_1(_self));
    });
  },
], [
  ["evaluateDefinitionCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzV2l0aEtleSgnZGVmaW5pdGlvbicpLmRvIHsgOmVhY2ggfAoJCQlzeXN0ZW0uZXZhbHVhdGUoZWFjaFsnY29udGVudHMnXSkKCQl9Cgl9",
  function (_self) {
    return _do_2(_codeBlocksWithKey_2(_self, "definition"), function (_each) {
      return _evaluate_2(_system, _at_2(_each, "contents"));
    });
  },
], [
  ["extractDocumentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcy5leHRyYWN0RG9jdW1lbnRhdGlvblRlc3RzCgl9",
  function (_self) {
    return _extractDocumentationTests_1(_lines_1(_self));
  },
], [
  ["fencedCodeBlockLineRanges"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubWFya2Rvd24uZG8geyA6ZWFjaCB8CgkJCShlYWNoWyd0eXBlJ10gPSAnY29kZUJsb2NrJykuaWZUcnVlIHsKCQkJCWxldCBbc3RhcnQsIGVuZF0gPSBlYWNoWydzb3VyY2VQb3NpdGlvbiddOwoJCQkJc2VsZi5saW5lc1tzdGFydFsxTF1dLmlzQ29kZUZlbmNlLmlmVHJ1ZSB7CgkJCQkJYW5zd2VyLmFkZCEoUmFuZ2Uoc3RhcnRbMUxdLCBlbmRbMUxdLCAxTCkpCgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = [];
    _do_2(_markdown_1(_self), function (_each) {
      return _ifTrue_2(
        _equalsSign_2(_at_2(_each, "type"), "codeBlock"),
        function () {
          let __SplVar1 = _assertIsOfSize_2(_at_2(_each, "sourcePosition"), 2n);
          let _start = _at_2(__SplVar1, 1n);
          let _end = _at_2(__SplVar1, 2n);
          return _ifTrue_2(
            _isCodeFence_1(_at_2(_lines_1(_self), _at_2(_start, 1n))),
            function () {
              return _addInPlace_2(
                _answer,
                _Range_3(_at_2(_start, 1n), _at_2(_end, 1n), 1n),
              );
            },
          );
        },
      );
    });
    return _answer;
  },
], [
  ["guides"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnR3VpZGVzOiAnKQoJfQ==",
  function (_self) {
    return _readCommaSeparatedField_2(_self, "Guides: ");
  },
], [
  ["hasDocumentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb2N1bWVudGF0aW9uVGVzdHMuaXNOb3RFbXB0eQoJfQ==",
  function (_self) {
    return _isNotEmpty_1(_documentationTests_1(_self));
  },
], [
  ["hasRationale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb25hbGUuaXNOb3RFbXB0eQoJfQ==",
  function (_self) {
    return _isNotEmpty_1(_rationale_1(_self));
  },
], [
  ["hasReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWZlcmVuY2VzLmlzTm90RW1wdHkKCX0=",
  function (_self) {
    return _isNotEmpty_1(_references_1(_self));
  },
], [
  ["hasSignatures"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYXR1cmVzLmlzTm90RW1wdHkKCX0=",
  function (_self) {
    return _isNotEmpty_1(_signatures_1(_self));
  },
], [
  ["hasUnicode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmljb2RlLmlzTm90RW1wdHkKCX0=",
  function (_self) {
    return _isNotEmpty_1(_unicode_1(_self));
  },
], [
  ["hasValidImageSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmltYWdlQ29kZUJsb2NrczsKCQljLmlzRW1wdHkgfCB7CgkJCWxldCBsID0gYy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5jb2RlQmxvY2tJbWFnZUlkZW50aWZpZXIuYXNjaWlWYWx1ZQoJCQl9OwoJCQlsZXQgayA9IGwuc2l6ZTsKCQkJbGV0IGEgPSAnQScuYXNjaWlWYWx1ZTsKCQkJKGwgIT0gW2EgLi4gYSArIGtdKQoJCX0KCX0=",
  function (_self) {
    let _c = _imageCodeBlocks_1(_self);
    return _verticalLine_2(_isEmpty_1(_c), function () {
      let _l = _collect_2(_c, function (_each) {
        return _asciiValue_1(_codeBlockImageIdentifier_1(_each));
      });
      let _k = _size_1(_l);
      let _a = _asciiValue_1("A");
      return (_exclamationMarkEqualsSign_2(
        _l,
        _listRange_2(_a, _plusSign_2(_a, _k)),
      ));
    });
  },
], [
  ["helpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcmFncmFwaHMgPSBzZWxmLnBhcmFncmFwaHM7CgkJbGV0IHRvcGljID0gc2VsZi5vcmlnaW5OYW1lOwoJCWxldCBsYW5ndWFnZSA9ICdzcGwnOwoJCXBhcmFncmFwaHMuZGV0ZWN0SW5kaWNlcyB7IDplYWNoIHwKCQkJZWFjaC5iZWdpbnNXaXRoKCd+fn5zcGwnKQoJCX0uY29sbGVjdCB7IDppIHwKCQkJbGV0IGNvbW1lbnRhcnkgPSBwYXJhZ3JhcGhzW2kgLSAxTF07CgkJCWxldCBjb2RlQmxvY2sgPSBwYXJhZ3JhcGhzW2ldLmxpbmVzOwoJCQlsZXQgYW5ub3RhdGlvbnMgPSBjb2RlQmxvY2tbMUxdLmFsbEJ1dEZpcnN0KDYpLnBhcnNlVW5xdW90ZWRBdHRyaWJ1dGVMaXN0OwoJCQlsZXQgcHJvZ3JhbVRleHQgPSBjb2RlQmxvY2suYWxsQnV0Rmlyc3RBbmRMYXN0LnVubGluZXM7CgkJCWxldCBoZWxwUHJvZ3JhbSA9IEhlbHBQcm9ncmFtKHRvcGljLCBsYW5ndWFnZSwgY29tbWVudGFyeSwgYW5ub3RhdGlvbnMsIHByb2dyYW1UZXh0KTsKCQkJaGVscFByb2dyYW0uaXNJbWFnZVByb2dyYW0uaWZUcnVlIHsKCQkJCShoZWxwUHJvZ3JhbS5tYXJrZG93bkltYWdlUmVmZXJlbmNlICE9IHBhcmFncmFwaHNbaSArIDFMXSkuaWZUcnVlIHsKCQkJCQlbJ2hlbHBQcm9ncmFtczogSW1hZ2UgcmVmZXJlbmNlIG1pc21hdGNoPycsIHRvcGljLCBhbm5vdGF0aW9uc10ucHJpbnRMaW5lCgkJCQl9CgkJCX07CgkJCWhlbHBQcm9ncmFtCgkJfQoJfQ==",
  function (_self) {
    let _paragraphs = _paragraphs_1(_self);
    let _topic = _originName_1(_self);
    let _language = "spl";
    return _collect_2(
      _detectIndices_2(_paragraphs, function (_each) {
        return _beginsWith_2(_each, "~~~spl");
      }),
      function (_i) {
        let _commentary = _at_2(_paragraphs, _hyphenMinus_2(_i, 1n));
        let _codeBlock = _lines_1(_at_2(_paragraphs, _i));
        let _annotations = _parseUnquotedAttributeList_1(
          _allButFirst_2(_at_2(_codeBlock, 1n), 6n),
        );
        let _programText = _unlines_1(_allButFirstAndLast_1(_codeBlock));
        let _helpProgram = _HelpProgram_5(
          _topic,
          _language,
          _commentary,
          _annotations,
          _programText,
        );
        _ifTrue_2(_isImageProgram_1(_helpProgram), function () {
          return _ifTrue_2(
            _exclamationMarkEqualsSign_2(
              _markdownImageReference_1(_helpProgram),
              _at_2(_paragraphs, _plusSign_2(_i, 1n)),
            ),
            function () {
              return _printLine_1([
                "helpPrograms: Image reference mismatch?",
                _topic,
                _annotations,
              ]);
            },
          );
        });
        return _helpProgram;
      },
    );
  },
], [
  ["imageCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzLnNlbGVjdChjb2RlQmxvY2tJc0ltYWdlLzEpCgl9",
  function (_self) {
    return _select_2(_codeBlocks_1(_self), _codeBlockIsImage_1);
  },
], [
  ["imageHelpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwUHJvZ3JhbXMuc2VsZWN0KGlzSW1hZ2VQcm9ncmFtLzEpCgl9",
  function (_self) {
    return _select_2(_helpPrograms_1(_self), _isImageProgram_1);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0hlbHAgJiB7CgkJCXNlbGYuaXNFcXVhbEJ5QXROYW1lZFNsb3RzKAoJCQkJYW5PYmplY3QsCgkJCQlbJ29yaWdpbicgJ3NvdXJjZSddLAoJCQkJYUZ1bmN0aW9uLzIKCQkJKQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isHelp_1(_anObject), function () {
      return _isEqualByAtNamedSlots_4(
        _self,
        _anObject,
        ["origin", "source"],
        _aFunction_2,
      );
    });
  },
], [
  ["isGuideFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4ucGF0aE5hbWUuaW5jbHVkZXNTdWJzdHJpbmcoJ0hlbHAvR3VpZGUnKQoJfQ==",
  function (_self) {
    return _includesSubstring_2(_pathName_1(_origin_1(_self)), "Help/Guide");
  },
], [
  ["isReferenceFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4ucGF0aE5hbWUuaW5jbHVkZXNTdWJzdHJpbmcoJ0hlbHAvUmVmZXJlbmNlJykKCX0=",
  function (_self) {
    return _includesSubstring_2(
      _pathName_1(_origin_1(_self)),
      "Help/Reference",
    );
  },
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpbmVzJykgewoJCQlzZWxmLnNvdXJjZS5saW5lcwoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "lines", function () {
      return _lines_1(_source_1(_self));
    });
  },
], [
  ["linesFromWhile"],
  ["self", "index", "aFunction/2"],
  "eyA6c2VsZiA6aW5kZXggOmFGdW5jdGlvbi8yIHwKCQlsZXQgbGluZXMgPSBzZWxmLmxpbmVzOwoJCWxldCBsaW1pdCA9IGxpbmVzLnNpemU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJaW5kZXggPD0gbGltaXQgJiB7CgkJCQlhRnVuY3Rpb24obGluZXNbaW5kZXhdLCBpbmRleCkKCQkJfQoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyLmFkZCEobGluZXNbaW5kZXhdKTsKCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _index, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _index, _aFunction_2",
    );

    let _lines = _lines_1(_self);
    let _limit = _size_1(_lines);
    let _answer = [];
    _whileTrue_2(function () {
      return _ampersand_2(
        _lessThanSignEqualsSign_2(_index, _limit),
        function () {
          return _aFunction_2(_at_2(_lines, _index), _index);
        },
      );
    }, function () {
      _addInPlace_2(_answer, _at_2(_lines, _index));
      return _index = _plusSign_2(_index, 1n);
    });
    return _answer;
  },
], [
  ["markdown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ21hcmtkb3duJykgewoJCQlNYXJrZG93bihzZWxmLnNvdXJjZSkKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "markdown", function () {
      return _Markdown_1(_source_1(_self));
    });
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ25hbWUnKSB7CgkJCWxldCBlbnRyeSA9IHNlbGYubGluZXNbMV07CgkJCWVudHJ5LmJlZ2luc1dpdGgoJyMgJykuaWYgewoJCQkJZW50cnkuZHJvcCgyKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0hlbHBGaWxlPj5uYW1lJywgW2VudHJ5XSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "name", function () {
      let _entry = _at_2(_lines_1(_self), 1n);
      return _if_3(_beginsWith_2(_entry, "# "), function () {
        return _drop_2(_entry, 2n);
      }, function () {
        return _error_3(_self, "HelpFile>>name", [_entry]);
      });
    });
  },
], [
  ["nameOrTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JlZmVyZW5jZUZpbGUuaWYgewoJCQlsZXQgZmlyc3RXb3JkID0gc2VsZi5uYW1lLndvcmRzLmZpcnN0OwoJCQlmaXJzdFdvcmQuaXNTcGxPcGVyYXRvck5hbWUuaWYgewoJCQkJZmlyc3RXb3JkLnNwbE9wZXJhdG9yVG9rZW5OYW1lCgkJCX0gewoJCQkJZmlyc3RXb3JkCgkJCX0KCQl9IHsKCQkJc2VsZi5uYW1lCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isReferenceFile_1(_self), function () {
      let _firstWord = _first_1(_words_1(_name_1(_self)));
      return _if_3(_isSplOperatorName_1(_firstWord), function () {
        return _splOperatorTokenName_1(_firstWord);
      }, function () {
        return _firstWord;
      });
    }, function () {
      return _name_1(_self);
    });
  },
], [
  ["oeisHelpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwUHJvZ3JhbXMuc2VsZWN0KGlzT2Vpc1Byb2dyYW0vMSkKCX0=",
  function (_self) {
    return _select_2(_helpPrograms_1(_self), _isOeisProgram_1);
  },
], [
  ["oeisReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcwoJCS5jb2xsZWN0IHsgOnMgfAoJCQlzLm1hdGNoUmVndWxhckV4cHJlc3Npb24oJ29laXMub3JnL0FbMC05XSsnKQoJCX0uZGVsZXRlTWlzc2luZwoJCS5jb2xsZWN0IHsgOnMgfAoJCQlzLmxhc3QoN0wpCgkJfS5sZXhpY29ncmFwaGljU29ydAoJCS5udWIKCX0=",
  function (_self) {
    return _nub_1(
      _lexicographicSort_1(
        _collect_2(
          _deleteMissing_1(_collect_2(_lines_1(_self), function (_s) {
            return _matchRegularExpression_2(_s, "oeis.org/A[0-9]+");
          })),
          function (_s) {
            return _last_2(_s, 7n);
          },
        ),
      ),
    );
  },
], [
  ["originName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4uZmlsZU5hbWVXaXRob3V0RXh0ZW5zaW9ucy5kZWNvZGVVcmkKCX0=",
  function (_self) {
    return _decodeUri_1(_fileNameWithoutExtensions_1(_origin_1(_self)));
  },
], [
  ["paragraphFrom"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYubGluZXNGcm9tV2hpbGUoaW5kZXgpIHsgOmVhY2ggOnVudXNlZEluZGV4IHwKCQkJZWFjaC5pc05vdEVtcHR5CgkJfQoJfQ==",
  function (_self, _index) {
    return _linesFromWhile_3(_self, _index, function (_each, _unusedIndex) {
      return _isNotEmpty_1(_each);
    });
  },
], [
  ["paragraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3BhcmFncmFwaHMnKSB7CgkJCXNlbGYuc291cmNlLnBhcmFncmFwaHMKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "paragraphs", function () {
      return _paragraphs_1(_source_1(_self));
    });
  },
], [
  ["rationale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkUGFyYWdyYXBoRmllbGQoJ19SYXRpb25hbGVfOicpCgl9",
  function (_self) {
    return _readParagraphField_2(_self, "_Rationale_:");
  },
], [
  ["readCommaSeparatedField"],
  ["self", "prefix"],
  "eyA6c2VsZiA6cHJlZml4IHwKCQlzZWxmLmNhY2hlZChwcmVmaXgpIHsKCQkJc2VsZi5saW5lcy5kZXRlY3RJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQkJZWFjaC5iZWdpbnNXaXRoKHByZWZpeCkKCQkJfSB7IDppdGVtIHwKCQkJCWl0ZW0uZHJvcChwcmVmaXguc2l6ZSkuc3BsaXRPbignLCAnKQoJCQl9IHsKCQkJCVtdCgkJCX0KCQl9Cgl9",
  function (_self, _prefix) {
    return _cached_3(_self, _prefix, function () {
      return _detectIfFoundIfNone_4(_lines_1(_self), function (_each) {
        return _beginsWith_2(_each, _prefix);
      }, function (_item) {
        return _splitOn_2(_drop_2(_item, _size_1(_prefix)), ", ");
      }, function () {
        return [];
      });
    });
  },
], [
  ["readParagraphField"],
  ["self", "prefix"],
  "eyA6c2VsZiA6cHJlZml4IHwKCQlzZWxmLmNhY2hlZChwcmVmaXgpIHsKCQkJbGV0IGxpbmVzID0gc2VsZi5saW5lczsKCQkJbGV0IGxpbWl0ID0gbGluZXMuc2l6ZTsKCQkJbGV0IGluZGV4ID0gbGluZXMuZmluZEZpcnN0IHsgOmVhY2ggfAoJCQkJZWFjaCA9IHByZWZpeAoJCQl9OwoJCQlpbmRleC5pc1Bvc2l0aXZlLmlmIHsKCQkJCXNlbGYubGluZXNGcm9tV2hpbGUoaW5kZXggKyAxKSB7IDplYWNoIDp1bnVzZWRJbmRleCB8CgkJCQkJZWFjaC5pc05vdEVtcHR5CgkJCQl9CgkJCX0gewoJCQkJW10KCQkJfQoJCX0KCX0=",
  function (_self, _prefix) {
    return _cached_3(_self, _prefix, function () {
      let _lines = _lines_1(_self);
      let _limit = _size_1(_lines);
      let _index = _findFirst_2(_lines, function (_each) {
        return _equalsSign_2(_each, _prefix);
      });
      return _if_3(_isPositive_1(_index), function () {
        return _linesFromWhile_3(
          _self,
          _plusSign_2(_index, 1n),
          function (_each, _unusedIndex) {
            return _isNotEmpty_1(_each);
          },
        );
      }, function () {
        return [];
      });
    });
  },
], [
  ["references"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkUGFyYWdyYXBoRmllbGQoJ1JlZmVyZW5jZXM6JykKCX0=",
  function (_self) {
    return _readParagraphField_2(_self, "References:");
  },
], [
  ["seeAlso"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnU2VlIGFsc286ICcpCgl9",
  function (_self) {
    return _readCommaSeparatedField_2(_self, "See also: ");
  },
], [
  ["signatures"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lc0Zyb21XaGlsZSgzKSB7IDplYWNoIDp1bnVzZWRJbmRleCB8CgkJCWVhY2guYmVnaW5zV2l0aCgnLSBfJykKCQl9Cgl9",
  function (_self) {
    return _linesFromWhile_3(_self, 3n, function (_each, _unusedIndex) {
      return _beginsWith_2(_each, "- _");
    });
  },
], [
  ["synopsis"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXNjcmlwdGlvbi51bmxpbmVzLnNlbnRlbmNlcy5maXJzdAoJfQ==",
  function (_self) {
    return _first_1(_sentences_1(_unlines_1(_description_1(_self))));
  },
], [
  ["terseReferenceEntry"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHRlc3RDb3VudCA9IDBMOwoJCWxldCBwYXNzQ291bnQgPSAwTDsKCQlsZXQgZXJyb3JDb3VudCA9IDBMOwoJCShzZWxmLmRvY3VtZW50YXRpb25UZXN0cy5zaXplID4gMEwpLmlmVHJ1ZSB7CgkJCWxldCB2ZXJib3NlTGV2ZWwgPSBvcHRpb25zWyd2ZXJib3NlTGV2ZWwnXTsKCQkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCQlzZWxmLmRvY3VtZW50YXRpb25UZXN0cy5kbyB7IDplYWNoIHwKCQkJCXRlc3RDb3VudCA6PSB0ZXN0Q291bnQgKyAxTDsKCQkJCSh2ZXJib3NlTGV2ZWwgPiAxTCkuaWZUcnVlIHsKCQkJCQkoJwknICsrIGVhY2guZm9ybWF0KS5wcmludExpbmUKCQkJCX07CgkJCQl7CgkJCQkJZWFjaC5ldmFsdWF0ZQoJCQkJfS5pZkVycm9yIHsgOnVudXNlZEVycm9yIHwKCQkJCQkoJwlFUlJPUjogJyArKyBlYWNoLmZvcm1hdCkucHJpbnRMaW5lOwoJCQkJCWVycm9yQ291bnQgOj0gZXJyb3JDb3VudCArIDFMOwoJCQkJCWZhbHNlCgkJCQl9LmlmIHsKCQkJCQlwYXNzQ291bnQgOj0gcGFzc0NvdW50ICsgMUwKCQkJCX0gewoJCQkJCSgnCUZBSUw6ICcgKysgZWFjaC5mb3JtYXQpLnByaW50TGluZQoJCQkJfQoJCQl9CgkJfTsKCQlbdGVzdENvdW50LCBwYXNzQ291bnQsIGVycm9yQ291bnRdCgl9",
  function (_self, _options) {
    let _testCount = 0n;
    let _passCount = 0n;
    let _errorCount = 0n;
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_documentationTests_1(_self)), 0n),
      function () {
        let _verboseLevel = _at_2(_options, "verboseLevel");
        _evaluateDefinitionCodeBlocks_1(_self);
        return _do_2(_documentationTests_1(_self), function (_each) {
          _testCount = _plusSign_2(_testCount, 1n);
          _ifTrue_2(_greaterThanSign_2(_verboseLevel, 1n), function () {
            return _printLine_1(_plusSignPlusSign_2("	", _format_1(_each)));
          });
          return _if_3(
            _ifError_2(function () {
              return _evaluate_1(_each);
            }, function (_unusedError) {
              _printLine_1(_plusSignPlusSign_2("	ERROR: ", _format_1(_each)));
              _errorCount = _plusSign_2(_errorCount, 1n);
              return false;
            }),
            function () {
              return _passCount = _plusSign_2(_passCount, 1n);
            },
            function () {
              return _printLine_1(
                _plusSignPlusSign_2("	FAIL: ", _format_1(_each)),
              );
            },
          );
        });
      },
    );
    return [_testCount, _passCount, _errorCount];
  },
], [
  ["unicode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnVW5pY29kZTogJykKCX0=",
  function (_self) {
    return _readCommaSeparatedField_2(_self, "Unicode: ");
  },
], [
  ["unspecifiedCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzLnJlamVjdCB7IDplYWNoIHwKCQkJZWFjaFsnY29udGVudHMnXS5pc0RvY3VtZW50YXRpb25UZXN0U3RyaW5nIHwgewoJCQkJZWFjaFsnYXR0cmlidXRlcyddLmlzRW1wdHkubm90CgkJCX0KCQl9Cgl9",
  function (_self) {
    return _reject_2(_codeBlocks_1(_self), function (_each) {
      return _verticalLine_2(
        _isDocumentationTestString_1(_at_2(_each, "contents")),
        function () {
          return _not_1(_isEmpty_1(_at_2(_each, "attributes")));
        },
      );
    });
  },
], [
  ["writeImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcmJvc2VMZXZlbCA9IDA7CgkJKHZlcmJvc2VMZXZlbCA+IDApLmlmVHJ1ZSB7CgkJCVsnd3JpdGVJbWFnZUZpbGVzJywgc2VsZi5uYW1lXS5wcmludExpbmUKCQl9OwoJCXNlbGYud3JpdGVQbmdJbWFnZUZpbGVzOwoJCXNlbGYud3JpdGVTdmdJbWFnZUZpbGVzCgl9",
  function (_self) {
    let _verboseLevel = 0n;
    _ifTrue_2(_greaterThanSign_2(_verboseLevel, 0n), function () {
      return _printLine_1(["writeImageFiles", _name_1(_self)]);
    });
    _writePngImageFiles_1(_self);
    return _writeSvgImageFiles_1(_self);
  },
], [
  ["writePngImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCXNlbGYuY29kZUJsb2Nrc1dpdGhLZXkoJ3BuZycpLmRvIHsgOmVhY2ggfAoJCQlsZXQgZmlsZU5hbWUgPSBzZWxmLmNvZGVCbG9ja0ltYWdlRmlsZU5hbWUoZWFjaCk7CgkJCWZpbGVOYW1lLnByaW50TGluZTsKCQkJc3lzdGVtLmV2YWx1YXRlKGVhY2hbJ2NvbnRlbnRzJ10pLndyaXRlUG5nKGZpbGVOYW1lKQoJCX0KCX0=",
  function (_self) {
    _evaluateDefinitionCodeBlocks_1(_self);
    return _do_2(_codeBlocksWithKey_2(_self, "png"), function (_each) {
      let _fileName = _codeBlockImageFileName_2(_self, _each);
      _printLine_1(_fileName);
      return _writePng_2(
        _evaluate_2(_system, _at_2(_each, "contents")),
        _fileName,
      );
    });
  },
], [
  ["writeSvgImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCXNlbGYuY29kZUJsb2Nrc1dpdGhLZXkoJ3N2ZycpLmRvIHsgOmVhY2ggfAoJCQlsZXQgZmlsZU5hbWUgPSBzZWxmLmNvZGVCbG9ja0ltYWdlRmlsZU5hbWUoZWFjaCk7CgkJCWZpbGVOYW1lLnByaW50TGluZTsKCQkJc3lzdGVtLmV2YWx1YXRlKGVhY2hbJ2NvbnRlbnRzJ10pLmRyYXdpbmcud3JpdGVTdmcoZmlsZU5hbWUpCgkJfQoJfQ==",
  function (_self) {
    _evaluateDefinitionCodeBlocks_1(_self);
    return _do_2(_codeBlocksWithKey_2(_self, "svg"), function (_each) {
      let _fileName = _codeBlockImageFileName_2(_self, _each);
      _printLine_1(_fileName);
      return _writeSvg_2(
        _drawing_1(_evaluate_2(_system, _at_2(_each, "contents"))),
        _fileName,
      );
    });
  },
]]);
_declareMethodList_3(["String", "URL"], "HelpFile", [[
  ["HelpFile"],
  ["origin", "source"],
  "eyA6b3JpZ2luIDpzb3VyY2UgfAoJCW5ld0hlbHBGaWxlKCkuaW5pdGlhbGl6ZVNsb3RzKG9yaWdpbiwgc291cmNlLCBSZWNvcmQoKSkKCX0=",
  function (_origin, _source) {
    return _initializeSlots_4(_newHelpFile_0(), _origin, _source, _Record_0());
  },
]]);
_declareMethodList_3(["String"], "HelpFile", [[
  ["helpFileName"],
  ["topic", "extension"],
  "eyA6dG9waWMgOmV4dGVuc2lvbiB8CgkJJ0hlbHAvJS8lLmhlbHAlJy5mb3JtYXQoCgkJCVsKCQkJCXRvcGljLmluY2x1ZGVzKCcgJykuaWYgewoJCQkJCSdHdWlkZScKCQkJCX0gewoJCQkJCSdSZWZlcmVuY2UnCgkJCQl9LAoJCQkJdG9waWMsCgkJCQlleHRlbnNpb24KCQkJXQoJCSkKCX0=",
  function (_topic, _extension) {
    return _format_2("Help/%/%.help%", [
      _if_3(_includes_2(_topic, " "), function () {
        return "Guide";
      }, function () {
        return "Reference";
      }),
      _topic,
      _extension,
    ]);
  },
], [
  ["helpFileName"],
  ["topic"],
  "eyA6dG9waWMgfAoJCXRvcGljLmhlbHBGaWxlTmFtZSgnLnNsJykKCX0=",
  function (_topic) {
    return _helpFileName_2(_topic, ".sl");
  },
]]);
_declareMethodList_3(["System"], "HelpFile", [[
  ["helpFiles"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBGaWxlcycgKysga2luZCkgewoJCQlsZXQgYW5zd2VyID0gW107CgkJCXNlbGYuaGVscEZpbGVzRG8oCgkJCQlraW5kLCAnLionLCAwCgkJCSkgeyA6ZWFjaCB8CgkJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _kind) {
    return _cached_3(
      _self,
      _plusSignPlusSign_2("helpFiles", _kind),
      function () {
        let _answer = [];
        _helpFilesDo_5(_self, _kind, ".*", 0n, function (_each) {
          return _addInPlace_2(_answer, _each);
        });
        return _answer;
      },
    );
  },
], [
  ["helpFilesDo"],
  ["self", "kind", "pattern", "verboseLevel", "aFunction/1"],
  "eyA6c2VsZiA6a2luZCA6cGF0dGVybiA6dmVyYm9zZUxldmVsIDphRnVuY3Rpb24vMSB8CgkJbGV0IGRpcmVjdG9yeU5hbWUgPSBzZWxmLnNwbEZpbGVOYW1lKCdIZWxwLycgKysga2luZCk7CgkJc2VsZgoJCS5yZWFkRGlyZWN0b3J5RmlsZU5hbWVzKGRpcmVjdG9yeU5hbWUpCgkJLnNvcnQKCQkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmVuZHNXaXRoKCcuaGVscC5zbCcpICYgewoJCQkJZWFjaC5wYXRoQmFzZU5hbWUubWF0Y2hlc1JlZ3VsYXJFeHByZXNzaW9uKHBhdHRlcm4pCgkJCX0KCQl9LmRvIHsgOmVhY2ggfAoJCQlsZXQgdGV4dCA9IHN5c3RlbS5yZWFkVGV4dEZpbGUoZWFjaCk7CgkJCWxldCBoZWxwID0gSGVscEZpbGUoCgkJCQllYWNoLmZpbGVVcmwsCgkJCQl0ZXh0CgkJCSk7CgkJCSh2ZXJib3NlTGV2ZWwgPiAwKS5pZlRydWUgewoJCQkJZWFjaC5wcmludExpbmUKCQkJfTsKCQkJYUZ1bmN0aW9uKGhlbHApCgkJfQoJfQ==",
  function (_self, _kind, _pattern, _verboseLevel, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _kind, _pattern, _verboseLevel, _aFunction_1",
    );

    let _directoryName = _splFileName_2(
      _self,
      _plusSignPlusSign_2("Help/", _kind),
    );
    return _do_2(
      _select_2(
        _sort_1(_readDirectoryFileNames_2(_self, _directoryName)),
        function (_each) {
          return _ampersand_2(_endsWith_2(_each, ".help.sl"), function () {
            return _matchesRegularExpression_2(
              _pathBaseName_1(_each),
              _pattern,
            );
          });
        },
      ),
      function (_each) {
        let _text = _readTextFile_2(_system, _each);
        let _help = _HelpFile_2(_fileUrl_1(_each), _text);
        _ifTrue_2(_greaterThanSign_2(_verboseLevel, 0n), function () {
          return _printLine_1(_each);
        });
        return _aFunction_1(_help);
      },
    );
  },
], [
  ["helpImageIndex"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJWwoJCQknIyBIZWxwIEltYWdlIEluZGV4JywKCQkJJycKCQldICsrIHNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5KAoJCQlpc0ltYWdlUHJvZ3JhbS8xCgkJKS5rZXlzQW5kVmFsdWVzQ29sbGVjdCB7IDpuIDplIHwKCQkJWwoJCQkJJy0gYCVgJy5mb3JtYXQoW25dKQoJCQldICsrIGUud2l0aEluZGV4Q29sbGVjdCB7IDpwIDppIHwKCQkJCWxldCBpbWFnZVRpdGxlID0gb3B0aW9uc1snaW1hZ2VQcm9ncmFtVGV4dCddLmlmIHsKCQkJCQknICIlIicuZm9ybWF0KFtwLmNvbmRlbnNlZFByb2dyYW1UZXh0XSkKCQkJCX0gewoJCQkJCScnCgkJCQl9OwoJCQkJW24sIGUuc2l6ZSwgaV0ucHJpbnRMaW5lOwoJCQkJJyAgJS4gIVtdKEhlbHAvSW1hZ2UvJSUpJwoJCQkJLmZvcm1hdCgKCQkJCQlbCgkJCQkJCWksCgkJCQkJCXAuaW1hZ2VGaWxlTmFtZSwKCQkJCQkJaW1hZ2VUaXRsZQoJCQkJCV0KCQkJCSkKCQkJfQoJCX0udmFsdWVzLmNhdGVuYXRlCgl9",
  function (_self, _options) {
    return _plusSignPlusSign_2(
      ["# Help Image Index", ""],
      _catenate_1(
        _values_1(
          _keysAndValuesCollect_2(
            _helpProgramDictionary_2(_self, _isImageProgram_1),
            function (_n, _e) {
              return _plusSignPlusSign_2(
                [_format_2("- `%`", [_n])],
                _withIndexCollect_2(_e, function (_p, _i) {
                  let _imageTitle = _if_3(
                    _at_2(_options, "imageProgramText"),
                    function () {
                      return _format_2(' "%"', [_condensedProgramText_1(_p)]);
                    },
                    function () {
                      return "";
                    },
                  );
                  _printLine_1([_n, _size_1(_e), _i]);
                  return _format_2("  %. ![](Help/Image/%%)", [
                    _i,
                    _imageFileName_1(_p),
                    _imageTitle,
                  ]);
                }),
              );
            },
          ),
        ),
      ),
    );
  },
], [
  ["helpImageIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwSW1hZ2VJbmRleCgKCQkJKAoJCQkJaW1hZ2VQcm9ncmFtVGV4dDogZmFsc2UKCQkJKQoJCSkKCX0=",
  function (_self) {
    return _helpImageIndex_2(_self, _Record_1([["imageProgramText", false]]));
  },
], [
  ["helpImageProgramsText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc3lzdGVtLmhlbHBQcm9ncmFtc1NlbGVjdCgKCQkJaXNJbWFnZVByb2dyYW0vMQoJCSkuY29sbGVjdCB7IDpwIHwKCQkJcC5tYXJrZG93blRleHQob3B0aW9ucykKCQl9Cgl9",
  function (_self, _options) {
    return _collect_2(
      _helpProgramsSelect_2(_system, _isImageProgram_1),
      function (_p) {
        return _markdownText_2(_p, _options);
      },
    );
  },
], [
  ["helpProgramDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBQcm9ncmFtRGljdGlvbmFyeScpIHsKCQkJbGV0IGFuc3dlciA9IFJlY29yZCgpOwoJCQlzZWxmLmhlbHBGaWxlcygnUmVmZXJlbmNlJykuZG8geyA6ZWFjaCB8CgkJCQlsZXQgcCA9IGVhY2guaGVscFByb2dyYW1zOwoJCQkJcC5pZk5vdEVtcHR5IHsKCQkJCQlhbnN3ZXIuYWRkIShlYWNoLm9yaWdpbk5hbWUgLT4gcCkKCQkJCX0KCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "helpProgramDictionary", function () {
      let _answer = _Record_0();
      _do_2(_helpFiles_2(_self, "Reference"), function (_each) {
        let _p = _helpPrograms_1(_each);
        return _ifNotEmpty_2(_p, function () {
          return _addInPlace_2(
            _answer,
            _hyphenMinusGreaterThanSign_2(_originName_1(_each), _p),
          );
        });
      });
      return _answer;
    });
  },
], [
  ["helpProgramDictionary"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guc2VsZWN0KGFGdW5jdGlvbi8xKQoJCX0uc2VsZWN0KGlzTm90RW1wdHkvMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _select_2(
      _collect_2(_helpProgramDictionary_1(_self), function (_each) {
        return _select_2(_each, _aFunction_1);
      }),
      _isNotEmpty_1,
    );
  },
], [
  ["helpProgramTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBQcm9ncmFtVGFibGUnKSB7CgkJCXNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5LmtleXNBbmRFYWNoVmFsdWUKCQl9Cgl9",
  function (_self) {
    return _cached_3(_self, "helpProgramTable", function () {
      return _keysAndEachValue_1(_helpProgramDictionary_1(_self));
    });
  },
], [
  ["helpProgramTable"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscFByb2dyYW1UYWJsZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoWzJdKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _select_2(_helpProgramTable_1(_self), function (_each) {
      return _aFunction_1(_at_2(_each, 2n));
    });
  },
], [
  ["helpProgramsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscEZpbGVzKCdSZWZlcmVuY2UnKS5kbyB7IDpoZWxwRmlsZSB8CgkJCWhlbHBGaWxlLmhlbHBQcm9ncmFtcy5kbyhhRnVuY3Rpb24vMSkKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_helpFiles_2(_self, "Reference"), function (_helpFile) {
      return _do_2(_helpPrograms_1(_helpFile), _aFunction_1);
    });
  },
], [
  ["helpProgramsSelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmhlbHBQcm9ncmFtc0RvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = [];
    _helpProgramsDo_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _addInPlace_2(_answer, _each);
      });
    });
    return _answer;
  },
], [
  ["oeisImageIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9laXNQcm9ncmFtcyA9IHNlbGYuaGVscFByb2dyYW1zU2VsZWN0KAoJCQlpc09laXNQcm9ncmFtLzEKCQkpOwoJCWxldCBvZWlzSWRlbnRpZmllcnMgPSBvZWlzUHJvZ3JhbXMuY29sbGVjdCgKCQkJb2Vpc0lkZW50aWZpZXIvMQoJCSkudW5pcXVlKD09KTsKCQlbCgkJCScjIEludGVnZXIgU2VxdWVuY2UgSW1hZ2UgSW5kZXgnLAoJCQknJwoJCV0gKysgb2Vpc0lkZW50aWZpZXJzLmNvbGxlY3QgeyA6aSB8CgkJCVsKCQkJCSctIFslXShodHRwczovL29laXMub3JnLyUvKScuZm9ybWF0KFtpLCBpXSksCgkJCQlvZWlzUHJvZ3JhbXMuc2VsZWN0IHsgOnAgfAoJCQkJCXAub2Vpc0lkZW50aWZpZXIgPSBpCgkJCQl9LndpdGhJbmRleENvbGxlY3QgeyA6cCA6aiB8CgkJCQkJJyAgJS4gJScuZm9ybWF0KFtqLCBwLm1hcmtkb3duSW1hZ2VSZWZlcmVuY2VdKQoJCQkJfQoJCQldCgkJfS5mbGF0dGVuCgl9",
  function (_self) {
    let _oeisPrograms = _helpProgramsSelect_2(_self, _isOeisProgram_1);
    let _oeisIdentifiers = _unique_2(
      _collect_2(_oeisPrograms, _oeisIdentifier_1),
      _equalsSignEqualsSign_2,
    );
    return _plusSignPlusSign_2(
      ["# Integer Sequence Image Index", ""],
      _flatten_1(_collect_2(_oeisIdentifiers, function (_i) {
        return [
          _format_2("- [%](https://oeis.org/%/)", [_i, _i]),
          _withIndexCollect_2(
            _select_2(_oeisPrograms, function (_p) {
              return _equalsSign_2(_oeisIdentifier_1(_p), _i);
            }),
            function (_p, _j) {
              return _format_2("  %. %", [_j, _markdownImageReference_1(_p)]);
            },
          ),
        ];
      })),
    );
  },
], [
  ["oeisImageProgramsText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc3lzdGVtLmhlbHBQcm9ncmFtc1NlbGVjdCgKCQkJaXNJbWFnZVByb2dyYW0vMS5wcmVkaWNhdGVBbmQoCgkJCQlpc09laXNQcm9ncmFtLzEKCQkJKQoJCSkuc29ydE9uISgKCQkJb2Vpc0lkZW50aWZpZXIvMQoJCSkuY29sbGVjdCB7IDpwIHwKCQkJcC5tYXJrZG93blRleHQob3B0aW9ucykKCQl9Cgl9",
  function (_self, _options) {
    return _collect_2(
      _sortOnInPlace_2(
        _helpProgramsSelect_2(
          _system,
          _predicateAnd_2(_isImageProgram_1, _isOeisProgram_1),
        ),
        _oeisIdentifier_1,
      ),
      function (_p) {
        return _markdownText_2(_p, _options);
      },
    );
  },
], [
  ["readHelpFile"],
  ["self", "topic"],
  "eyA6c2VsZiA6dG9waWMgfAoJCWxldCBmaWxlTmFtZSA9IHNlbGYuc3BsRmlsZU5hbWUoCgkJCXRvcGljLmhlbHBGaWxlTmFtZQoJCSk7CgkJSGVscEZpbGUoCgkJCWZpbGVOYW1lLmZpbGVVcmwsCgkJCXNlbGYucmVhZFRleHRGaWxlKGZpbGVOYW1lKQoJCSkKCX0=",
  function (_self, _topic) {
    let _fileName = _splFileName_2(_self, _helpFileName_1(_topic));
    return _HelpFile_2(
      _fileUrl_1(_fileName),
      _readTextFile_2(_self, _fileName),
    );
  },
]]);
_declareMethodList_3(["String"], "HelpFile", [[
  ["helpFilePreprocessor"],
  ["topic"],
  "eyA6dG9waWMgfAoJCWxldCBpbnB1dEZpbGVQYXRoID0gdG9waWMuaGVscEZpbGVOYW1lKCcucHJlJykuc3BsRmlsZVBhdGg7CgkJaW5wdXRGaWxlUGF0aC5oZWxwRnJhZ21lbnRQcmVwcm9jZXNzb3IKCX0=",
  function (_topic) {
    let _inputFilePath = _splFilePath_1(_helpFileName_2(_topic, ".pre"));
    return _helpFragmentPreprocessor_1(_inputFilePath);
  },
], [
  ["helpFragment"],
  ["topic", "key", "value"],
  "eyA6dG9waWMgOmtleSA6dmFsdWUgfAoJCWxldCBoZWxwRmlsZSA9IHN5c3RlbS5yZWFkSGVscEZpbGUodG9waWMpOwoJCWxldCBbY29kZUJsb2NrXSA9IGhlbHBGaWxlLmNvZGVCbG9ja3NXaXRoQXR0cmlidXRlKGtleSwgdmFsdWUpOwoJCWNvZGVCbG9jay5hdCgnY29udGVudHMnKQoJfQ==",
  function (_topic, _key, _value) {
    let _helpFile = _readHelpFile_2(_system, _topic);
    let __SplVar2 = _assertIsOfSize_2(
      _codeBlocksWithAttribute_3(_helpFile, _key, _value),
      1n,
    );
    let _codeBlock = _at_2(__SplVar2, 1n);
    return _at_2(_codeBlock, "contents");
  },
], [
  ["helpFragment"],
  ["topic", "key", "value", "indices"],
  "eyA6dG9waWMgOmtleSA6dmFsdWUgOmluZGljZXMgfAoJCWxldCBoZWxwRmlsZSA9IHN5c3RlbS5yZWFkSGVscEZpbGUodG9waWMpOwoJCWxldCBwYXJhZ3JhcGhzID0gaGVscEZpbGUucGFyYWdyYXBoczsKCQlsZXQgcHJlZml4ID0gJ35+fnNwbCAlPSUnLmZvcm1hdChba2V5LCB2YWx1ZV0pOwoJCWxldCBpbmRleCA9IHBhcmFncmFwaHMuZGV0ZWN0SW5kZXggeyA6ZWFjaCB8CgkJCWVhY2guYmVnaW5zV2l0aChwcmVmaXgpCgkJfTsKCQlsZXQgY29kZUZyYWdtZW50ID0gcGFyYWdyYXBoc1tpbmRleF0ubGluZXMuYWxsQnV0Rmlyc3RBbmRMYXN0OwoJCVsKCQkJcGFyYWdyYXBocy5hdEFsbChpbmRleCArIGluZGljZXMpLAoJCQljb2RlRnJhZ21lbnQudW5saW5lcwoJCV0KCX0=",
  function (_topic, _key, _value, _indices) {
    let _helpFile = _readHelpFile_2(_system, _topic);
    let _paragraphs = _paragraphs_1(_helpFile);
    let _prefix = _format_2("~~~spl %=%", [_key, _value]);
    let _index = _detectIndex_2(_paragraphs, function (_each) {
      return _beginsWith_2(_each, _prefix);
    });
    let _codeFragment = _allButFirstAndLast_1(
      _lines_1(_at_2(_paragraphs, _index)),
    );
    return [
      _atAll_2(_paragraphs, _plusSign_2(_index, _indices)),
      _unlines_1(_codeFragment),
    ];
  },
], [
  ["helpFragmentPreprocessor"],
  ["inputText"],
  "eyA6aW5wdXRUZXh0IHwKCQlpbnB1dFRleHQubGluZXMuY29sbGVjdCB7IDpsaW5lIHwKCQkJbGluZS5iZWdpbnNXaXRoKCc8PDwnKS5pZiB7CgkJCQlsZXQgW2EsIGIsIGNdID0gbGluZS5kcm9wKDMpLnNwbGl0T24oJywnKTsKCQkJCWxldCBbZCwgZV0gPSBoZWxwRnJhZ21lbnQoYSwgYiwgYywgWy0xLCAxXSk7CgkJCQlbCgkJCQkJZFsxXSwKCQkJCQknJywKCQkJCQknYGBgJywKCQkJCQllLndpdGhvdXRUcmFpbGluZ0JsYW5rcywKCQkJCQknYGBgJywKCQkJCQknJywKCQkJCQlkWzJdCgkJCQldLnN0cmluZ0ludGVyY2FsYXRlKCdcbicpCgkJCX0gewoJCQkJbGluZQoJCQl9CgkJfS51bmxpbmVzCgl9",
  function (_inputText) {
    return _unlines_1(_collect_2(_lines_1(_inputText), function (_line) {
      return _if_3(_beginsWith_2(_line, "<<<"), function () {
        let __SplVar3 = _assertIsOfSize_2(
          _splitOn_2(_drop_2(_line, 3n), ","),
          3n,
        );
        let _a = _at_2(__SplVar3, 1n);
        let _b = _at_2(__SplVar3, 2n);
        let _c = _at_2(__SplVar3, 3n);
        let __SplVar4 = _assertIsOfSize_2(
          _helpFragment_4(_a, _b, _c, [-1n, 1n]),
          2n,
        );
        let _d = _at_2(__SplVar4, 1n);
        let _e = _at_2(__SplVar4, 2n);
        return _stringIntercalate_2([
          _at_2(_d, 1n),
          "",
          "```",
          _withoutTrailingBlanks_1(_e),
          "```",
          "",
          _at_2(_d, 2n),
        ], "\n");
      }, function () {
        return _line;
      });
    }));
  },
]]);
_declareMethodList_3(["FilePath"], "HelpFile", [[
  ["helpFragmentPreprocessor"],
  ["inputFilePath", "outputFilePath"],
  "eyA6aW5wdXRGaWxlUGF0aCA6b3V0cHV0RmlsZVBhdGggfAoJCWxldCBpbnB1dFRleHQgPSBpbnB1dEZpbGVQYXRoLnJlYWRUZXh0RmlsZTsKCQlsZXQgb3V0cHV0VGV4dCA9IGlucHV0VGV4dC5oZWxwRnJhZ21lbnRQcmVwcm9jZXNzb3I7CgkJb3V0cHV0RmlsZVBhdGgud3JpdGVUZXh0RmlsZShvdXRwdXRUZXh0KQoJfQ==",
  function (_inputFilePath, _outputFilePath) {
    let _inputText = _readTextFile_1(_inputFilePath);
    let _outputText = _helpFragmentPreprocessor_1(_inputText);
    return _writeTextFile_2(_outputFilePath, _outputText);
  },
], [
  ["helpFragmentPreprocessor"],
  ["inputFilePath"],
  "eyA6aW5wdXRGaWxlUGF0aCB8CgkJbGV0IGlucHV0VGV4dCA9IGlucHV0RmlsZVBhdGgucmVhZFRleHRGaWxlOwoJCWxldCBvdXRwdXRGaWxlUGF0aCA9IGlucHV0RmlsZVBhdGgucmVwbGFjZUV4dGVuc2lvbignLnByZScsICcuc2wnKTsKCQlpbnB1dEZpbGVQYXRoLmhlbHBGcmFnbWVudFByZXByb2Nlc3NvcihvdXRwdXRGaWxlUGF0aCkKCX0=",
  function (_inputFilePath) {
    let _inputText = _readTextFile_1(_inputFilePath);
    let _outputFilePath = _replaceExtension_3(_inputFilePath, ".pre", ".sl");
    return _helpFragmentPreprocessor_2(_inputFilePath, _outputFilePath);
  },
]]);
