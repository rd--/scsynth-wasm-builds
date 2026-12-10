/*  Requires: Cache  */

_declareMethodList_3(["Record"], "HelpFile", [[
  ["codeBlockImageIdentifier"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQljb2RlQmxvY2tbJ2F0dHJpYnV0ZXMnXVtjb2RlQmxvY2suY29kZUJsb2NrSW1hZ2VUeXBlXQoJfQ==",
  sl.annotateFunction(function (_codeBlock) {
    /* Statements */
    return _at_2(
      _at_2(_codeBlock, "attributes"),
      _codeBlockImageType_1(_codeBlock),
    );
  }, ["codeBlock"]),
], [
  ["codeBlockImageType"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQlsZXQgYXR0cmlidXRlcyA9IGNvZGVCbG9ja1snYXR0cmlidXRlcyddOwoJCVsncG5nJyAnc3ZnJ10uZGV0ZWN0IHsgOmVhY2ggfAoJCQlhdHRyaWJ1dGVzLmluY2x1ZGVzS2V5KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_codeBlock) {
    /* Statements */
    let _attributes = _at_2(_codeBlock, "attributes");
    return _detect_2(
      ["png", "svg"],
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesKey_2(_attributes, _each);
      }, ["each"]),
    );
  }, ["codeBlock"]),
], [
  ["codeBlockIsImage"],
  ["codeBlock"],
  "eyA6Y29kZUJsb2NrIHwKCQlsZXQgYXR0cmlidXRlcyA9IGNvZGVCbG9ja1snYXR0cmlidXRlcyddOwoJCVsncG5nJyAnc3ZnJ10uYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJYXR0cmlidXRlcy5pbmNsdWRlc0tleShlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_codeBlock) {
    /* Statements */
    let _attributes = _at_2(_codeBlock, "attributes");
    return _anySatisfy_2(
      ["png", "svg"],
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesKey_2(_attributes, _each);
      }, ["each"]),
    );
  }, ["codeBlock"]),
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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readCommaSeparatedField_2(_self, "Categories: ");
  }, ["self"]),
], [
  ["codeBlockImageFileName"],
  ["self", "codeBlock"],
  "eyA6c2VsZiA6Y29kZUJsb2NrIHwKCQlzeXN0ZW0uc3BsRmlsZU5hbWUoCgkJCSdIZWxwL0ltYWdlLyUtJS4lJy5mb3JtYXQoCgkJCQlbCgkJCQkJc2VsZi5vcmlnaW5OYW1lLAoJCQkJCWNvZGVCbG9jay5jb2RlQmxvY2tJbWFnZUlkZW50aWZpZXIsCgkJCQkJY29kZUJsb2NrLmNvZGVCbG9ja0ltYWdlVHlwZQoJCQkJXQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _codeBlock) {
    /* Statements */
    return _splFileName_2(
      _system,
      _format_2("Help/Image/%-%.%", [
        _originName_1(_self),
        _codeBlockImageIdentifier_1(_codeBlock),
        _codeBlockImageType_1(_codeBlock),
      ]),
    );
  }, ["self", "codeBlock"]),
], [
  ["codeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvZGVCbG9ja3MnKSB7CgkJCXNlbGYubWFya2Rvd24uY29kZUJsb2Nrcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJbGV0IGluZm9ybWF0aW9uID0gZWFjaFsnaW5mb3JtYXRpb24nXTsKCQkJCWluZm9ybWF0aW9uLmlzRW1wdHkuaWYgewoJCQkJCWVhY2hbJ2F0dHJpYnV0ZXMnXSA6PSBSZWNvcmQoKQoJCQkJfSB7CgkJCQkJZWFjaFsnYXR0cmlidXRlcyddIDo9IGluZm9ybWF0aW9uLnBhcnNlVW5xdW90ZWRBdHRyaWJ1dGVMaXN0CgkJCQl9OwoJCQkJZWFjaAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "codeBlocks",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _codeBlocks_1(_markdown_1(_self)),
          sl.annotateFunction(function (_each) {
            /* Statements */
            let _information = _at_2(_each, "information");
            _if_3(
              _isEmpty_1(_information),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_each, "attributes", _Record_0());
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _each,
                  "attributes",
                  _parseUnquotedAttributeList_1(_information),
                );
              }, []),
            );
            return _each;
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["codeBlocksWithAttribute"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJc2VsZi5jb2RlQmxvY2tzLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsnYXR0cmlidXRlcyddLmluY2x1ZGVzQXNzb2NpYXRpb24oa2V5IC0+IHZhbHVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    return _select_2(
      _codeBlocks_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesAssociation_2(
          _at_2(_each, "attributes"),
          _hyphenMinusGreaterThanSign_2(_key, _value),
        );
      }, ["each"]),
    );
  }, ["self", "key", "value"]),
], [
  ["codeBlocksWithKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmNvZGVCbG9ja3Muc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoWydhdHRyaWJ1dGVzJ10uaW5jbHVkZXNLZXkoa2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _select_2(
      _codeBlocks_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesKey_2(_at_2(_each, "attributes"), _key);
      }, ["each"]),
    );
  }, ["self", "key"]),
], [
  ["definitionCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzV2l0aEtleSgnZGVmaW5pdGlvbicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _codeBlocksWithKey_2(_self, "definition");
  }, ["self"]),
], [
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluZGV4ID0gM0w7CgkJc2VsZi5oYXNTaWduYXR1cmVzLmlmVHJ1ZSB7CgkJCWluZGV4IDo9IGluZGV4ICsgc2VsZi5zaWduYXR1cmVzLnNpemUgKyAxTAoJCX07CgkJc2VsZi5wYXJhZ3JhcGhGcm9tKGluZGV4KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _index = 3n;
    _ifTrue_2(
      _hasSignatures_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _index = _plusSign_2(
          _plusSign_2(_index, _size_1(_signatures_1(_self))),
          1n,
        );
      }, []),
    );
    return _paragraphFrom_2(_self, _index);
  }, ["self"]),
], [
  ["documentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2RvY3VtZW50YXRpb25UZXN0cycpIHsKCQkJc2VsZi5saW5lcy5leHRyYWN0RG9jdW1lbnRhdGlvblRlc3RzCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "documentationTests",
      sl.annotateFunction(function () {
        /* Statements */
        return _extractDocumentationTests_1(_lines_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["evaluateDefinitionCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzV2l0aEtleSgnZGVmaW5pdGlvbicpLmRvIHsgOmVhY2ggfAoJCQlzeXN0ZW0uZXZhbHVhdGUoZWFjaFsnY29udGVudHMnXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _do_2(
      _codeBlocksWithKey_2(_self, "definition"),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _evaluate_2(_system, _at_2(_each, "contents"));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["extractDocumentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcy5leHRyYWN0RG9jdW1lbnRhdGlvblRlc3RzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _extractDocumentationTests_1(_lines_1(_self));
  }, ["self"]),
], [
  ["fencedCodeBlockLineRanges"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubWFya2Rvd24uZG8geyA6ZWFjaCB8CgkJCShlYWNoWyd0eXBlJ10gPSAnY29kZUJsb2NrJykuaWZUcnVlIHsKCQkJCWxldCBbc3RhcnQsIGVuZF0gPSBlYWNoWydzb3VyY2VQb3NpdGlvbiddOwoJCQkJc2VsZi5saW5lc1tzdGFydFsxTF1dLmlzQ29kZUZlbmNlLmlmVHJ1ZSB7CgkJCQkJYW5zd2VyLmFkZCEoUmFuZ2Uoc3RhcnRbMUxdLCBlbmRbMUxdLCAxTCkpCgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _markdown_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_each, "type"), "codeBlock"),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(
              _at_2(_each, "sourcePosition"),
              2n,
            );
            let _start = _at_2(__SplVar1, 1n);
            let _end = _at_2(__SplVar1, 2n);
            return _ifTrue_2(
              _isCodeFence_1(_at_2(_lines_1(_self), _at_2(_start, 1n))),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _Range_3(_at_2(_start, 1n), _at_2(_end, 1n), 1n),
                );
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["guides"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnR3VpZGVzOiAnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readCommaSeparatedField_2(_self, "Guides: ");
  }, ["self"]),
], [
  ["hasDocumentationTests"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb2N1bWVudGF0aW9uVGVzdHMuaXNOb3RFbXB0eQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotEmpty_1(_documentationTests_1(_self));
  }, ["self"]),
], [
  ["hasRationale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb25hbGUuaXNOb3RFbXB0eQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotEmpty_1(_rationale_1(_self));
  }, ["self"]),
], [
  ["hasReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWZlcmVuY2VzLmlzTm90RW1wdHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotEmpty_1(_references_1(_self));
  }, ["self"]),
], [
  ["hasSignatures"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWduYXR1cmVzLmlzTm90RW1wdHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotEmpty_1(_signatures_1(_self));
  }, ["self"]),
], [
  ["hasUnicode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmljb2RlLmlzTm90RW1wdHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotEmpty_1(_unicode_1(_self));
  }, ["self"]),
], [
  ["hasValidImageSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmltYWdlQ29kZUJsb2NrczsKCQljLmlzRW1wdHkgfCB7CgkJCWxldCBsID0gYy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5jb2RlQmxvY2tJbWFnZUlkZW50aWZpZXIuYXNjaWlWYWx1ZQoJCQl9OwoJCQlsZXQgayA9IGwuc2l6ZTsKCQkJbGV0IGEgPSAnQScuYXNjaWlWYWx1ZTsKCQkJKGwgIT0gW2EgLi4gYSArIGtdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _imageCodeBlocks_1(_self);
    return _verticalLine_2(
      _isEmpty_1(_c),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _collect_2(
          _c,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _asciiValue_1(_codeBlockImageIdentifier_1(_each));
          }, ["each"]),
        );
        let _k = _size_1(_l);
        let _a = _asciiValue_1("A");
        return (_exclamationMarkEqualsSign_2(
          _l,
          _listRange_2(_a, _plusSign_2(_a, _k)),
        ));
      }, []),
    );
  }, ["self"]),
], [
  ["helpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcmFncmFwaHMgPSBzZWxmLnBhcmFncmFwaHM7CgkJbGV0IHRvcGljID0gc2VsZi5vcmlnaW5OYW1lOwoJCWxldCBsYW5ndWFnZSA9ICdzcGwnOwoJCXBhcmFncmFwaHMuZGV0ZWN0SW5kaWNlcyB7IDplYWNoIHwKCQkJZWFjaC5iZWdpbnNXaXRoKCd+fn5zcGwnKQoJCX0uY29sbGVjdCB7IDppIHwKCQkJbGV0IGNvbW1lbnRhcnkgPSBwYXJhZ3JhcGhzW2kgLSAxXTsKCQkJbGV0IGNvZGVCbG9jayA9IHBhcmFncmFwaHNbaV0ubGluZXM7CgkJCWxldCBhbm5vdGF0aW9ucyA9IGNvZGVCbG9ja1sxXS5hbGxCdXRGaXJzdCg2KS5wYXJzZVVucXVvdGVkQXR0cmlidXRlTGlzdDsKCQkJbGV0IHByb2dyYW1UZXh0ID0gY29kZUJsb2NrLmFsbEJ1dEZpcnN0QW5kTGFzdC51bmxpbmVzOwoJCQlsZXQgaGVscFByb2dyYW0gPSBIZWxwUHJvZ3JhbSh0b3BpYywgbGFuZ3VhZ2UsIGNvbW1lbnRhcnksIGFubm90YXRpb25zLCBwcm9ncmFtVGV4dCk7CgkJCWhlbHBQcm9ncmFtLmlzSW1hZ2VQcm9ncmFtLmlmVHJ1ZSB7CgkJCQkoaGVscFByb2dyYW0ubWFya2Rvd25JbWFnZVJlZmVyZW5jZSAhPSBwYXJhZ3JhcGhzW2kgKyAxXSkuaWZUcnVlIHsKCQkJCQlbJ2hlbHBQcm9ncmFtczogSW1hZ2UgcmVmZXJlbmNlIG1pc21hdGNoPycsIHRvcGljLCBhbm5vdGF0aW9uc10ucHJpbnRMaW5lCgkJCQl9CgkJCX07CgkJCWhlbHBQcm9ncmFtCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _paragraphs = _paragraphs_1(_self);
    let _topic = _originName_1(_self);
    let _language = "spl";
    return _collect_2(
      _detectIndices_2(
        _paragraphs,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _beginsWith_2(_each, "~~~spl");
        }, ["each"]),
      ),
      sl.annotateFunction(function (_i) {
        /* Statements */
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
        _ifTrue_2(
          _isImageProgram_1(_helpProgram),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(
                _markdownImageReference_1(_helpProgram),
                _at_2(_paragraphs, _plusSign_2(_i, 1n)),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1([
                  "helpPrograms: Image reference mismatch?",
                  _topic,
                  _annotations,
                ]);
              }, []),
            );
          }, []),
        );
        return _helpProgram;
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["imageCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzLnNlbGVjdChjb2RlQmxvY2tJc0ltYWdlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_codeBlocks_1(_self), _codeBlockIsImage_1);
  }, ["self"]),
], [
  ["imageHelpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwUHJvZ3JhbXMuc2VsZWN0KGlzSW1hZ2VQcm9ncmFtLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_helpPrograms_1(_self), _isImageProgram_1);
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0hlbHAgJiB7CgkJCXNlbGYuaXNFcXVhbEJ5QXROYW1lZFNsb3RzKAoJCQkJYW5PYmplY3QsCgkJCQlbJ29yaWdpbicgJ3NvdXJjZSddLAoJCQkJYUZ1bmN0aW9uLzIKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isHelp_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualByAtNamedSlots_4(
          _self,
          _anObject,
          ["origin", "source"],
          _aFunction_2,
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isGuideFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4ucGF0aE5hbWUuaW5jbHVkZXNTdWJzdHJpbmcoJ0hlbHAvR3VpZGUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesSubstring_2(_pathName_1(_origin_1(_self)), "Help/Guide");
  }, ["self"]),
], [
  ["isReferenceFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4ucGF0aE5hbWUuaW5jbHVkZXNTdWJzdHJpbmcoJ0hlbHAvUmVmZXJlbmNlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesSubstring_2(
      _pathName_1(_origin_1(_self)),
      "Help/Reference",
    );
  }, ["self"]),
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpbmVzJykgewoJCQlzZWxmLnNvdXJjZS5saW5lcwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "lines",
      sl.annotateFunction(function () {
        /* Statements */
        return _lines_1(_source_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["linesFromWhile"],
  ["self", "index", "aFunction/2"],
  "eyA6c2VsZiA6aW5kZXggOmFGdW5jdGlvbi8yIHwKCQlsZXQgbGluZXMgPSBzZWxmLmxpbmVzOwoJCWxldCBsaW1pdCA9IGxpbmVzLnNpemU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJaW5kZXggPD0gbGltaXQgJiB7CgkJCQlhRnVuY3Rpb24obGluZXNbaW5kZXhdLCBpbmRleCkKCQkJfQoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyLmFkZCEobGluZXNbaW5kZXhdKTsKCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _index, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _index, _aFunction_2",
    ); /* Statements */
    let _lines = _lines_1(_self);
    let _limit = _size_1(_lines);
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_index, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_at_2(_lines, _index), _index);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _at_2(_lines, _index));
        return _index = _plusSign_2(_index, 1n);
      }, []),
    );
    return _answer;
  }, ["self", "index", "aFunction/2"]),
], [
  ["markdown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ21hcmtkb3duJykgewoJCQlNYXJrZG93bihzZWxmLnNvdXJjZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "markdown",
      sl.annotateFunction(function () {
        /* Statements */
        return _Markdown_1(_source_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ25hbWUnKSB7CgkJCWxldCBlbnRyeSA9IHNlbGYubGluZXNbMV07CgkJCWVudHJ5LmJlZ2luc1dpdGgoJyMgJykuaWYgewoJCQkJZW50cnkuZHJvcCgyKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0hlbHBGaWxlPj5uYW1lJywgW2VudHJ5XSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "name",
      sl.annotateFunction(function () {
        /* Statements */
        let _entry = _at_2(_lines_1(_self), 1n);
        return _if_3(
          _beginsWith_2(_entry, "# "),
          sl.annotateFunction(function () {
            /* Statements */
            return _drop_2(_entry, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_self, "HelpFile>>name", [_entry]);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["nameOrTokenName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JlZmVyZW5jZUZpbGUuaWYgewoJCQlsZXQgZmlyc3RXb3JkID0gc2VsZi5uYW1lLndvcmRzLmZpcnN0OwoJCQlmaXJzdFdvcmQuaXNTcGxPcGVyYXRvck5hbWUuaWYgewoJCQkJZmlyc3RXb3JkLnNwbE9wZXJhdG9yVG9rZW5OYW1lCgkJCX0gewoJCQkJZmlyc3RXb3JkCgkJCX0KCQl9IHsKCQkJc2VsZi5uYW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isReferenceFile_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _firstWord = _first_1(_words_1(_name_1(_self)));
        return _if_3(
          _isSplOperatorName_1(_firstWord),
          sl.annotateFunction(function () {
            /* Statements */
            return _splOperatorTokenName_1(_firstWord);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _firstWord;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _name_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["oeisHelpPrograms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwUHJvZ3JhbXMuc2VsZWN0KGlzT2Vpc1Byb2dyYW0vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_helpPrograms_1(_self), _isOeisProgram_1);
  }, ["self"]),
], [
  ["oeisReferences"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lcwoJCS5jb2xsZWN0IHsgOnMgfAoJCQlzLm1hdGNoUmVndWxhckV4cHJlc3Npb24oJ29laXMub3JnL0FbMC05XSsnKQoJCX0uZGVsZXRlTWlzc2luZwoJCS5jb2xsZWN0IHsgOnMgfAoJCQlzLmxhc3QoNykKCQl9LmxleGljb2dyYXBoaWNTb3J0CgkJLm51YgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nub_1(
      _lexicographicSort_1(
        _collect_2(
          _deleteMissing_1(
            _collect_2(
              _lines_1(_self),
              sl.annotateFunction(function (_s) {
                /* Statements */
                return _matchRegularExpression_2(_s, "oeis.org/A[0-9]+");
              }, ["s"]),
            ),
          ),
          sl.annotateFunction(function (_s) {
            /* Statements */
            return _last_2(_s, 7n);
          }, ["s"]),
        ),
      ),
    );
  }, ["self"]),
], [
  ["originName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4uZmlsZU5hbWVXaXRob3V0RXh0ZW5zaW9ucy5kZWNvZGVVcmkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _decodeUri_1(_fileNameWithoutExtensions_1(_origin_1(_self)));
  }, ["self"]),
], [
  ["paragraphFrom"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYubGluZXNGcm9tV2hpbGUoaW5kZXgpIHsgOmVhY2ggOnVudXNlZEluZGV4IHwKCQkJZWFjaC5pc05vdEVtcHR5CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _linesFromWhile_3(
      _self,
      _index,
      sl.annotateFunction(function (_each, _unusedIndex) {
        /* Statements */
        return _isNotEmpty_1(_each);
      }, ["each", "unusedIndex"]),
    );
  }, ["self", "index"]),
], [
  ["paragraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3BhcmFncmFwaHMnKSB7CgkJCXNlbGYuc291cmNlLnBhcmFncmFwaHMKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "paragraphs",
      sl.annotateFunction(function () {
        /* Statements */
        return _paragraphs_1(_source_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["rationale"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkUGFyYWdyYXBoRmllbGQoJ19SYXRpb25hbGVfOicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readParagraphField_2(_self, "_Rationale_:");
  }, ["self"]),
], [
  ["readCommaSeparatedField"],
  ["self", "prefix"],
  "eyA6c2VsZiA6cHJlZml4IHwKCQlzZWxmLmNhY2hlZChwcmVmaXgpIHsKCQkJc2VsZi5saW5lcy5kZXRlY3RJZkZvdW5kSWZOb25lIHsgOmVhY2ggfAoJCQkJZWFjaC5iZWdpbnNXaXRoKHByZWZpeCkKCQkJfSB7IDppdGVtIHwKCQkJCWl0ZW0uZHJvcChwcmVmaXguc2l6ZSkuc3BsaXRPbignLCAnKQoJCQl9IHsKCQkJCVtdCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _prefix) {
    /* Statements */
    return _cached_3(
      _self,
      _prefix,
      sl.annotateFunction(function () {
        /* Statements */
        return _detectIfFoundIfNone_4(
          _lines_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _beginsWith_2(_each, _prefix);
          }, ["each"]),
          sl.annotateFunction(function (_item) {
            /* Statements */
            return _splitOn_2(_drop_2(_item, _size_1(_prefix)), ", ");
          }, ["item"]),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
        );
      }, []),
    );
  }, ["self", "prefix"]),
], [
  ["readParagraphField"],
  ["self", "prefix"],
  "eyA6c2VsZiA6cHJlZml4IHwKCQlzZWxmLmNhY2hlZChwcmVmaXgpIHsKCQkJbGV0IGxpbmVzID0gc2VsZi5saW5lczsKCQkJbGV0IGxpbWl0ID0gbGluZXMuc2l6ZTsKCQkJbGV0IGluZGV4ID0gbGluZXMuZmluZEZpcnN0IHsgOmVhY2ggfAoJCQkJZWFjaCA9IHByZWZpeAoJCQl9OwoJCQlpbmRleC5pc1Bvc2l0aXZlLmlmIHsKCQkJCXNlbGYubGluZXNGcm9tV2hpbGUoaW5kZXggKyAxKSB7IDplYWNoIDp1bnVzZWRJbmRleCB8CgkJCQkJZWFjaC5pc05vdEVtcHR5CgkJCQl9CgkJCX0gewoJCQkJW10KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _prefix) {
    /* Statements */
    return _cached_3(
      _self,
      _prefix,
      sl.annotateFunction(function () {
        /* Statements */
        let _lines = _lines_1(_self);
        let _limit = _size_1(_lines);
        let _index = _findFirst_2(
          _lines,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_each, _prefix);
          }, ["each"]),
        );
        return _if_3(
          _isPositive_1(_index),
          sl.annotateFunction(function () {
            /* Statements */
            return _linesFromWhile_3(
              _self,
              _plusSign_2(_index, 1n),
              sl.annotateFunction(function (_each, _unusedIndex) {
                /* Statements */
                return _isNotEmpty_1(_each);
              }, ["each", "unusedIndex"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
        );
      }, []),
    );
  }, ["self", "prefix"]),
], [
  ["references"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkUGFyYWdyYXBoRmllbGQoJ1JlZmVyZW5jZXM6JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readParagraphField_2(_self, "References:");
  }, ["self"]),
], [
  ["seeAlso"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnU2VlIGFsc286ICcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readCommaSeparatedField_2(_self, "See also: ");
  }, ["self"]),
], [
  ["signatures"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5lc0Zyb21XaGlsZSgzKSB7IDplYWNoIDp1bnVzZWRJbmRleCB8CgkJCWVhY2guYmVnaW5zV2l0aCgnLSBfJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linesFromWhile_3(
      _self,
      3n,
      sl.annotateFunction(function (_each, _unusedIndex) {
        /* Statements */
        return _beginsWith_2(_each, "- _");
      }, ["each", "unusedIndex"]),
    );
  }, ["self"]),
], [
  ["synopsis"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXNjcmlwdGlvbi51bmxpbmVzLnNlbnRlbmNlcy5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_sentences_1(_unlines_1(_description_1(_self))));
  }, ["self"]),
], [
  ["terseReferenceEntry"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHRlc3RDb3VudCA9IDBMOwoJCWxldCBwYXNzQ291bnQgPSAwTDsKCQlsZXQgZXJyb3JDb3VudCA9IDBMOwoJCShzZWxmLmRvY3VtZW50YXRpb25UZXN0cy5zaXplID4gMEwpLmlmVHJ1ZSB7CgkJCWxldCB2ZXJib3NlTGV2ZWwgPSBvcHRpb25zWyd2ZXJib3NlTGV2ZWwnXTsKCQkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCQlzZWxmLmRvY3VtZW50YXRpb25UZXN0cy5kbyB7IDplYWNoIHwKCQkJCXRlc3RDb3VudCA6PSB0ZXN0Q291bnQgKyAxTDsKCQkJCSh2ZXJib3NlTGV2ZWwgPiAxTCkuaWZUcnVlIHsKCQkJCQkoJwknICsrIGVhY2guZm9ybWF0KS5wcmludExpbmUKCQkJCX07CgkJCQl7CgkJCQkJZWFjaC5ldmFsdWF0ZQoJCQkJfS5pZkVycm9yIHsgOnVudXNlZEVycm9yIHwKCQkJCQkoJwlFUlJPUjogJyArKyBlYWNoLmZvcm1hdCkucHJpbnRMaW5lOwoJCQkJCWVycm9yQ291bnQgOj0gZXJyb3JDb3VudCArIDFMOwoJCQkJCWZhbHNlCgkJCQl9LmlmIHsKCQkJCQlwYXNzQ291bnQgOj0gcGFzc0NvdW50ICsgMUwKCQkJCX0gewoJCQkJCSgnCUZBSUw6ICcgKysgZWFjaC5mb3JtYXQpLnByaW50TGluZQoJCQkJfQoJCQl9CgkJfTsKCQlbdGVzdENvdW50LCBwYXNzQ291bnQsIGVycm9yQ291bnRdCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _testCount = 0n;
    let _passCount = 0n;
    let _errorCount = 0n;
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_documentationTests_1(_self)), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _verboseLevel = _at_2(_options, "verboseLevel");
        _evaluateDefinitionCodeBlocks_1(_self);
        return _do_2(
          _documentationTests_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            _testCount = _plusSign_2(_testCount, 1n);
            _ifTrue_2(
              _greaterThanSign_2(_verboseLevel, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(
                  _plusSignPlusSign_2("	", _format_1(_each)),
                );
              }, []),
            );
            return _if_3(
              _ifError_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  return _evaluate_1(_each);
                }, []),
                sl.annotateFunction(function (_unusedError) {
                  /* Statements */
                  _printLine_1(
                    _plusSignPlusSign_2("	ERROR: ", _format_1(_each)),
                  );
                  _errorCount = _plusSign_2(_errorCount, 1n);
                  return false;
                }, ["unusedError"]),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _passCount = _plusSign_2(_passCount, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _printLine_1(
                  _plusSignPlusSign_2("	FAIL: ", _format_1(_each)),
                );
              }, []),
            );
          }, ["each"]),
        );
      }, []),
    );
    return [_testCount, _passCount, _errorCount];
  }, ["self", "options"]),
], [
  ["unicode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFkQ29tbWFTZXBhcmF0ZWRGaWVsZCgnVW5pY29kZTogJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readCommaSeparatedField_2(_self, "Unicode: ");
  }, ["self"]),
], [
  ["unspecifiedCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlQmxvY2tzLnJlamVjdCB7IDplYWNoIHwKCQkJZWFjaFsnY29udGVudHMnXS5pc0RvY3VtZW50YXRpb25UZXN0U3RyaW5nIHwgewoJCQkJZWFjaFsnYXR0cmlidXRlcyddLmlzRW1wdHkubm90CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reject_2(
      _codeBlocks_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _verticalLine_2(
          _isDocumentationTestString_1(_at_2(_each, "contents")),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isEmpty_1(_at_2(_each, "attributes")));
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["writeImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcmJvc2VMZXZlbCA9IDA7CgkJKHZlcmJvc2VMZXZlbCA+IDApLmlmVHJ1ZSB7CgkJCVsnd3JpdGVJbWFnZUZpbGVzJywgc2VsZi5uYW1lXS5wcmludExpbmUKCQl9OwoJCXNlbGYud3JpdGVQbmdJbWFnZUZpbGVzOwoJCXNlbGYud3JpdGVTdmdJbWFnZUZpbGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _verboseLevel = 0n;
    _ifTrue_2(
      _greaterThanSign_2(_verboseLevel, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _printLine_1(["writeImageFiles", _name_1(_self)]);
      }, []),
    );
    _writePngImageFiles_1(_self);
    return _writeSvgImageFiles_1(_self);
  }, ["self"]),
], [
  ["writePngImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCXNlbGYuY29kZUJsb2Nrc1dpdGhLZXkoJ3BuZycpLmRvIHsgOmVhY2ggfAoJCQlsZXQgZmlsZU5hbWUgPSBzZWxmLmNvZGVCbG9ja0ltYWdlRmlsZU5hbWUoZWFjaCk7CgkJCWZpbGVOYW1lLnByaW50TGluZTsKCQkJc3lzdGVtLmV2YWx1YXRlKGVhY2hbJ2NvbnRlbnRzJ10pLndyaXRlUG5nKGZpbGVOYW1lKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _evaluateDefinitionCodeBlocks_1(_self);
    return _do_2(
      _codeBlocksWithKey_2(_self, "png"),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _fileName = _codeBlockImageFileName_2(_self, _each);
        _printLine_1(_fileName);
        return _writePng_2(
          _evaluate_2(_system, _at_2(_each, "contents")),
          _fileName,
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["writeSvgImageFiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldmFsdWF0ZURlZmluaXRpb25Db2RlQmxvY2tzOwoJCXNlbGYuY29kZUJsb2Nrc1dpdGhLZXkoJ3N2ZycpLmRvIHsgOmVhY2ggfAoJCQlsZXQgZmlsZU5hbWUgPSBzZWxmLmNvZGVCbG9ja0ltYWdlRmlsZU5hbWUoZWFjaCk7CgkJCWZpbGVOYW1lLnByaW50TGluZTsKCQkJc3lzdGVtLmV2YWx1YXRlKGVhY2hbJ2NvbnRlbnRzJ10pLmRyYXdpbmcud3JpdGVTdmcoZmlsZU5hbWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _evaluateDefinitionCodeBlocks_1(_self);
    return _do_2(
      _codeBlocksWithKey_2(_self, "svg"),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _fileName = _codeBlockImageFileName_2(_self, _each);
        _printLine_1(_fileName);
        return _writeSvg_2(
          _drawing_1(_evaluate_2(_system, _at_2(_each, "contents"))),
          _fileName,
        );
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String", "URL"], "HelpFile", [[
  ["HelpFile"],
  ["origin", "source"],
  "eyA6b3JpZ2luIDpzb3VyY2UgfAoJCW5ld0hlbHBGaWxlKCkuaW5pdGlhbGl6ZVNsb3RzKG9yaWdpbiwgc291cmNlLCBSZWNvcmQoKSkKCX0=",
  sl.annotateFunction(function (_origin, _source) {
    /* Statements */
    return _initializeSlots_4(_newHelpFile_0(), _origin, _source, _Record_0());
  }, ["origin", "source"]),
]]);
_declareMethodList_3(["String"], "HelpFile", [[
  ["helpFileName"],
  ["topic", "extension"],
  "eyA6dG9waWMgOmV4dGVuc2lvbiB8CgkJJ0hlbHAvJS8lLmhlbHAlJy5mb3JtYXQoCgkJCVsKCQkJCXRvcGljLmluY2x1ZGVzKCcgJykuaWYgewoJCQkJCSdHdWlkZScKCQkJCX0gewoJCQkJCSdSZWZlcmVuY2UnCgkJCQl9LAoJCQkJdG9waWMsCgkJCQlleHRlbnNpb24KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_topic, _extension) {
    /* Statements */
    return _format_2("Help/%/%.help%", [
      _if_3(
        _includes_2(_topic, " "),
        sl.annotateFunction(function () {
          /* Statements */
          return "Guide";
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return "Reference";
        }, []),
      ),
      _topic,
      _extension,
    ]);
  }, ["topic", "extension"]),
], [
  ["helpFileName"],
  ["topic"],
  "eyA6dG9waWMgfAoJCXRvcGljLmhlbHBGaWxlTmFtZSgnLnNsJykKCX0=",
  sl.annotateFunction(function (_topic) {
    /* Statements */
    return _helpFileName_2(_topic, ".sl");
  }, ["topic"]),
]]);
_declareMethodList_3(["System"], "HelpFile", [[
  ["helpFiles"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBGaWxlcycgKysga2luZCkgewoJCQlsZXQgYW5zd2VyID0gW107CgkJCXNlbGYuaGVscEZpbGVzRG8oCgkJCQlraW5kLCAnLionLCAwCgkJCSkgeyA6ZWFjaCB8CgkJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _cached_3(
      _self,
      _plusSignPlusSign_2("helpFiles", _kind),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _helpFilesDo_5(
          _self,
          _kind,
          ".*",
          0n,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self", "kind"]),
], [
  ["helpFilesDo"],
  ["self", "kind", "pattern", "verboseLevel", "aFunction/1"],
  "eyA6c2VsZiA6a2luZCA6cGF0dGVybiA6dmVyYm9zZUxldmVsIDphRnVuY3Rpb24vMSB8CgkJbGV0IGRpcmVjdG9yeU5hbWUgPSBzZWxmLnNwbEZpbGVOYW1lKCdIZWxwLycgKysga2luZCk7CgkJc2VsZgoJCS5yZWFkRGlyZWN0b3J5RmlsZU5hbWVzKGRpcmVjdG9yeU5hbWUpCgkJLnNvcnQKCQkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmVuZHNXaXRoKCcuaGVscC5zbCcpICYgewoJCQkJZWFjaC5wYXRoQmFzZU5hbWUubWF0Y2hlc1JlZ3VsYXJFeHByZXNzaW9uKHBhdHRlcm4pCgkJCX0KCQl9LmRvIHsgOmVhY2ggfAoJCQlsZXQgdGV4dCA9IHN5c3RlbS5yZWFkVGV4dEZpbGUoZWFjaCk7CgkJCWxldCBoZWxwID0gSGVscEZpbGUoCgkJCQllYWNoLmZpbGVVcmwsCgkJCQl0ZXh0CgkJCSk7CgkJCSh2ZXJib3NlTGV2ZWwgPiAwKS5pZlRydWUgewoJCQkJZWFjaC5wcmludExpbmUKCQkJfTsKCQkJYUZ1bmN0aW9uKGhlbHApCgkJfQoJfQ==",
  sl.annotateFunction(
    function (_self, _kind, _pattern, _verboseLevel, _aFunction_1) {
      sl.splArityCheck(
        _aFunction_1,
        1,
        "Function definition: _self, _kind, _pattern, _verboseLevel, _aFunction_1",
      ); /* Statements */
      let _directoryName = _splFileName_2(
        _self,
        _plusSignPlusSign_2("Help/", _kind),
      );
      return _do_2(
        _select_2(
          _sort_1(_readDirectoryFileNames_2(_self, _directoryName)),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ampersand_2(
              _endsWith_2(_each, ".help.sl"),
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(
                  _pathBaseName_1(_each),
                  _pattern,
                );
              }, []),
            );
          }, ["each"]),
        ),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _text = _readTextFile_2(_system, _each);
          let _help = _HelpFile_2(_fileUrl_1(_each), _text);
          _ifTrue_2(
            _greaterThanSign_2(_verboseLevel, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _printLine_1(_each);
            }, []),
          );
          return _aFunction_1(_help);
        }, ["each"]),
      );
    },
    ["self", "kind", "pattern", "verboseLevel", "aFunction/1"],
  ),
], [
  ["helpImageIndex"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJWwoJCQknIyBIZWxwIEltYWdlIEluZGV4JywKCQkJJycKCQldICsrIHNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5KAoJCQlpc0ltYWdlUHJvZ3JhbS8xCgkJKS5rZXlzQW5kVmFsdWVzQ29sbGVjdCB7IDpuIDplIHwKCQkJWwoJCQkJJy0gYCVgJy5mb3JtYXQoW25dKQoJCQldICsrIGUud2l0aEluZGV4Q29sbGVjdCB7IDpwIDppIHwKCQkJCWxldCBpbWFnZVRpdGxlID0gb3B0aW9uc1snaW1hZ2VQcm9ncmFtVGV4dCddLmlmIHsKCQkJCQknICIlIicuZm9ybWF0KFtwLmNvbmRlbnNlZFByb2dyYW1UZXh0XSkKCQkJCX0gewoJCQkJCScnCgkJCQl9OwoJCQkJW24sIGUuc2l6ZSwgaV0ucHJpbnRMaW5lOwoJCQkJJyAgJS4gIVtdKEhlbHAvSW1hZ2UvJSUpJwoJCQkJLmZvcm1hdCgKCQkJCQlbCgkJCQkJCWksCgkJCQkJCXAuaW1hZ2VGaWxlTmFtZSwKCQkJCQkJaW1hZ2VUaXRsZQoJCQkJCV0KCQkJCSkKCQkJfQoJCX0udmFsdWVzLmNhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _plusSignPlusSign_2(
      ["# Help Image Index", ""],
      _catenate_1(
        _values_1(
          _keysAndValuesCollect_2(
            _helpProgramDictionary_2(_self, _isImageProgram_1),
            sl.annotateFunction(function (_n, _e) {
              /* Statements */
              return _plusSignPlusSign_2(
                [_format_2("- `%`", [_n])],
                _withIndexCollect_2(
                  _e,
                  sl.annotateFunction(function (_p, _i) {
                    /* Statements */
                    let _imageTitle = _if_3(
                      _at_2(_options, "imageProgramText"),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _format_2(' "%"', [_condensedProgramText_1(_p)]);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return "";
                      }, []),
                    );
                    _printLine_1([_n, _size_1(_e), _i]);
                    return _format_2("  %. ![](Help/Image/%%)", [
                      _i,
                      _imageFileName_1(_p),
                      _imageTitle,
                    ]);
                  }, ["p", "i"]),
                ),
              );
            }, ["n", "e"]),
          ),
        ),
      ),
    );
  }, ["self", "options"]),
], [
  ["helpImageIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZWxwSW1hZ2VJbmRleCgKCQkJKAoJCQkJaW1hZ2VQcm9ncmFtVGV4dDogZmFsc2UKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _helpImageIndex_2(_self, _Record_1([["imageProgramText", false]]));
  }, ["self"]),
], [
  ["helpImageProgramsText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc3lzdGVtLmhlbHBQcm9ncmFtc1NlbGVjdCgKCQkJaXNJbWFnZVByb2dyYW0vMQoJCSkuY29sbGVjdCB7IDpwIHwKCQkJcC5tYXJrZG93blRleHQob3B0aW9ucykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _collect_2(
      _helpProgramsSelect_2(_system, _isImageProgram_1),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _markdownText_2(_p, _options);
      }, ["p"]),
    );
  }, ["self", "options"]),
], [
  ["helpProgramDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBQcm9ncmFtRGljdGlvbmFyeScpIHsKCQkJbGV0IGFuc3dlciA9IFJlY29yZCgpOwoJCQlzZWxmLmhlbHBGaWxlcygnUmVmZXJlbmNlJykuZG8geyA6ZWFjaCB8CgkJCQlsZXQgcCA9IGVhY2guaGVscFByb2dyYW1zOwoJCQkJcC5pZk5vdEVtcHR5IHsKCQkJCQlhbnN3ZXIuYWRkIShlYWNoLm9yaWdpbk5hbWUgLT4gcCkKCQkJCX0KCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "helpProgramDictionary",
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _Record_0();
        _do_2(
          _helpFiles_2(_self, "Reference"),
          sl.annotateFunction(function (_each) {
            /* Statements */
            let _p = _helpPrograms_1(_each);
            return _ifNotEmpty_2(
              _p,
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _hyphenMinusGreaterThanSign_2(_originName_1(_each), _p),
                );
              }, []),
            );
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["helpProgramDictionary"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guc2VsZWN0KGFGdW5jdGlvbi8xKQoJCX0uc2VsZWN0KGlzTm90RW1wdHkvMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _select_2(
      _collect_2(
        _helpProgramDictionary_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _select_2(_each, _aFunction_1);
        }, ["each"]),
      ),
      _isNotEmpty_1,
    );
  }, ["self", "aFunction/1"]),
], [
  ["helpProgramTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hlbHBQcm9ncmFtVGFibGUnKSB7CgkJCXNlbGYuaGVscFByb2dyYW1EaWN0aW9uYXJ5LmtleXNBbmRFYWNoVmFsdWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "helpProgramTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _keysAndEachValue_1(_helpProgramDictionary_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["helpProgramTable"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscFByb2dyYW1UYWJsZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoWzJdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _select_2(
      _helpProgramTable_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_at_2(_each, 2n));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["helpProgramsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaGVscEZpbGVzKCdSZWZlcmVuY2UnKS5kbyB7IDpoZWxwRmlsZSB8CgkJCWhlbHBGaWxlLmhlbHBQcm9ncmFtcy5kbyhhRnVuY3Rpb24vMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _helpFiles_2(_self, "Reference"),
      sl.annotateFunction(function (_helpFile) {
        /* Statements */
        return _do_2(_helpPrograms_1(_helpFile), _aFunction_1);
      }, ["helpFile"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["helpProgramsSelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmhlbHBQcm9ncmFtc0RvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2gpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    _helpProgramsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["oeisImageIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9laXNQcm9ncmFtcyA9IHNlbGYuaGVscFByb2dyYW1zU2VsZWN0KAoJCQlpc09laXNQcm9ncmFtLzEKCQkpOwoJCWxldCBvZWlzSWRlbnRpZmllcnMgPSBvZWlzUHJvZ3JhbXMuY29sbGVjdCgKCQkJb2Vpc0lkZW50aWZpZXIvMQoJCSkudW5pcXVlKD09KTsKCQlbCgkJCScjIEludGVnZXIgU2VxdWVuY2UgSW1hZ2UgSW5kZXgnLAoJCQknJwoJCV0gKysgb2Vpc0lkZW50aWZpZXJzLmNvbGxlY3QgeyA6aSB8CgkJCVsKCQkJCSctIFslXShodHRwczovL29laXMub3JnLyUvKScuZm9ybWF0KFtpLCBpXSksCgkJCQlvZWlzUHJvZ3JhbXMuc2VsZWN0IHsgOnAgfAoJCQkJCXAub2Vpc0lkZW50aWZpZXIgPSBpCgkJCQl9LndpdGhJbmRleENvbGxlY3QgeyA6cCA6aiB8CgkJCQkJJyAgJS4gJScuZm9ybWF0KFtqLCBwLm1hcmtkb3duSW1hZ2VSZWZlcmVuY2VdKQoJCQkJfQoJCQldCgkJfS5mbGF0dGVuCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _oeisPrograms = _helpProgramsSelect_2(_self, _isOeisProgram_1);
    let _oeisIdentifiers = _unique_2(
      _collect_2(_oeisPrograms, _oeisIdentifier_1),
      _equalsSignEqualsSign_2,
    );
    return _plusSignPlusSign_2(
      ["# Integer Sequence Image Index", ""],
      _flatten_1(
        _collect_2(
          _oeisIdentifiers,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return [
              _format_2("- [%](https://oeis.org/%/)", [_i, _i]),
              _withIndexCollect_2(
                _select_2(
                  _oeisPrograms,
                  sl.annotateFunction(function (_p) {
                    /* Statements */
                    return _equalsSign_2(_oeisIdentifier_1(_p), _i);
                  }, ["p"]),
                ),
                sl.annotateFunction(function (_p, _j) {
                  /* Statements */
                  return _format_2("  %. %", [
                    _j,
                    _markdownImageReference_1(_p),
                  ]);
                }, ["p", "j"]),
              ),
            ];
          }, ["i"]),
        ),
      ),
    );
  }, ["self"]),
], [
  ["oeisImageProgramsText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc3lzdGVtLmhlbHBQcm9ncmFtc1NlbGVjdCgKCQkJaXNJbWFnZVByb2dyYW0vMS5wcmVkaWNhdGVBbmQoCgkJCQlpc09laXNQcm9ncmFtLzEKCQkJKQoJCSkuc29ydE9uISgKCQkJb2Vpc0lkZW50aWZpZXIvMQoJCSkuY29sbGVjdCB7IDpwIHwKCQkJcC5tYXJrZG93blRleHQob3B0aW9ucykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _collect_2(
      _sortOnInPlace_2(
        _helpProgramsSelect_2(
          _system,
          _predicateAnd_2(_isImageProgram_1, _isOeisProgram_1),
        ),
        _oeisIdentifier_1,
      ),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _markdownText_2(_p, _options);
      }, ["p"]),
    );
  }, ["self", "options"]),
], [
  ["readHelpFile"],
  ["self", "topic"],
  "eyA6c2VsZiA6dG9waWMgfAoJCWxldCBmaWxlTmFtZSA9IHNlbGYuc3BsRmlsZU5hbWUoCgkJCXRvcGljLmhlbHBGaWxlTmFtZQoJCSk7CgkJSGVscEZpbGUoCgkJCWZpbGVOYW1lLmZpbGVVcmwsCgkJCXNlbGYucmVhZFRleHRGaWxlKGZpbGVOYW1lKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _topic) {
    /* Statements */
    let _fileName = _splFileName_2(_self, _helpFileName_1(_topic));
    return _HelpFile_2(
      _fileUrl_1(_fileName),
      _readTextFile_2(_self, _fileName),
    );
  }, ["self", "topic"]),
]]);
_declareMethodList_3(["String"], "HelpFile", [[
  ["helpFilePreprocessor"],
  ["topic"],
  "eyA6dG9waWMgfAoJCWxldCBpbnB1dEZpbGVQYXRoID0gdG9waWMuaGVscEZpbGVOYW1lKCcucHJlJykuc3BsRmlsZVBhdGg7CgkJaW5wdXRGaWxlUGF0aC5oZWxwRnJhZ21lbnRQcmVwcm9jZXNzb3IKCX0=",
  sl.annotateFunction(function (_topic) {
    /* Statements */
    let _inputFilePath = _splFilePath_1(_helpFileName_2(_topic, ".pre"));
    return _helpFragmentPreprocessor_1(_inputFilePath);
  }, ["topic"]),
], [
  ["helpFragment"],
  ["topic", "key", "value"],
  "eyA6dG9waWMgOmtleSA6dmFsdWUgfAoJCWxldCBoZWxwRmlsZSA9IHN5c3RlbS5yZWFkSGVscEZpbGUodG9waWMpOwoJCWxldCBbY29kZUJsb2NrXSA9IGhlbHBGaWxlLmNvZGVCbG9ja3NXaXRoQXR0cmlidXRlKGtleSwgdmFsdWUpOwoJCWNvZGVCbG9jay5hdCgnY29udGVudHMnKQoJfQ==",
  sl.annotateFunction(function (_topic, _key, _value) {
    /* Statements */
    let _helpFile = _readHelpFile_2(_system, _topic);
    let __SplVar2 = _assertIsOfSize_2(
      _codeBlocksWithAttribute_3(_helpFile, _key, _value),
      1n,
    );
    let _codeBlock = _at_2(__SplVar2, 1n);
    return _at_2(_codeBlock, "contents");
  }, ["topic", "key", "value"]),
], [
  ["helpFragment"],
  ["topic", "key", "value", "indices"],
  "eyA6dG9waWMgOmtleSA6dmFsdWUgOmluZGljZXMgfAoJCWxldCBoZWxwRmlsZSA9IHN5c3RlbS5yZWFkSGVscEZpbGUodG9waWMpOwoJCWxldCBwYXJhZ3JhcGhzID0gaGVscEZpbGUucGFyYWdyYXBoczsKCQlsZXQgcHJlZml4ID0gJ35+fnNwbCAlPSUnLmZvcm1hdChba2V5LCB2YWx1ZV0pOwoJCWxldCBpbmRleCA9IHBhcmFncmFwaHMuZGV0ZWN0SW5kZXggeyA6ZWFjaCB8CgkJCWVhY2guYmVnaW5zV2l0aChwcmVmaXgpCgkJfTsKCQlsZXQgY29kZUZyYWdtZW50ID0gcGFyYWdyYXBoc1tpbmRleF0ubGluZXMuYWxsQnV0Rmlyc3RBbmRMYXN0OwoJCVsKCQkJcGFyYWdyYXBocy5hdEFsbChpbmRleCArIGluZGljZXMpLAoJCQljb2RlRnJhZ21lbnQudW5saW5lcwoJCV0KCX0=",
  sl.annotateFunction(function (_topic, _key, _value, _indices) {
    /* Statements */
    let _helpFile = _readHelpFile_2(_system, _topic);
    let _paragraphs = _paragraphs_1(_helpFile);
    let _prefix = _format_2("~~~spl %=%", [_key, _value]);
    let _index = _detectIndex_2(
      _paragraphs,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _beginsWith_2(_each, _prefix);
      }, ["each"]),
    );
    let _codeFragment = _allButFirstAndLast_1(
      _lines_1(_at_2(_paragraphs, _index)),
    );
    return [
      _atAll_2(_paragraphs, _plusSign_2(_index, _indices)),
      _unlines_1(_codeFragment),
    ];
  }, ["topic", "key", "value", "indices"]),
], [
  ["helpFragmentPreprocessor"],
  ["inputText"],
  "eyA6aW5wdXRUZXh0IHwKCQlpbnB1dFRleHQubGluZXMuY29sbGVjdCB7IDpsaW5lIHwKCQkJbGluZS5iZWdpbnNXaXRoKCc8PDwnKS5pZiB7CgkJCQlsZXQgW2EsIGIsIGNdID0gbGluZS5kcm9wKDMpLnNwbGl0T24oJywnKTsKCQkJCWxldCBbZCwgZV0gPSBoZWxwRnJhZ21lbnQoYSwgYiwgYywgWy0xLCAxXSk7CgkJCQlbCgkJCQkJZFsxXSwKCQkJCQknJywKCQkJCQknYGBgJywKCQkJCQllLndpdGhvdXRUcmFpbGluZ0JsYW5rcywKCQkJCQknYGBgJywKCQkJCQknJywKCQkJCQlkWzJdCgkJCQldLnN0cmluZ0ludGVyY2FsYXRlKCdcbicpCgkJCX0gewoJCQkJbGluZQoJCQl9CgkJfS51bmxpbmVzCgl9",
  sl.annotateFunction(function (_inputText) {
    /* Statements */
    return _unlines_1(
      _collect_2(
        _lines_1(_inputText),
        sl.annotateFunction(function (_line) {
          /* Statements */
          return _if_3(
            _beginsWith_2(_line, "<<<"),
            sl.annotateFunction(function () {
              /* Statements */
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
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _line;
            }, []),
          );
        }, ["line"]),
      ),
    );
  }, ["inputText"]),
]]);
_declareMethodList_3(["FilePath"], "HelpFile", [[
  ["helpFragmentPreprocessor"],
  ["inputFilePath", "outputFilePath"],
  "eyA6aW5wdXRGaWxlUGF0aCA6b3V0cHV0RmlsZVBhdGggfAoJCWxldCBpbnB1dFRleHQgPSBpbnB1dEZpbGVQYXRoLnJlYWRUZXh0RmlsZTsKCQlsZXQgb3V0cHV0VGV4dCA9IGlucHV0VGV4dC5oZWxwRnJhZ21lbnRQcmVwcm9jZXNzb3I7CgkJb3V0cHV0RmlsZVBhdGgud3JpdGVUZXh0RmlsZShvdXRwdXRUZXh0KQoJfQ==",
  sl.annotateFunction(function (_inputFilePath, _outputFilePath) {
    /* Statements */
    let _inputText = _readTextFile_1(_inputFilePath);
    let _outputText = _helpFragmentPreprocessor_1(_inputText);
    return _writeTextFile_2(_outputFilePath, _outputText);
  }, ["inputFilePath", "outputFilePath"]),
], [
  ["helpFragmentPreprocessor"],
  ["inputFilePath"],
  "eyA6aW5wdXRGaWxlUGF0aCB8CgkJbGV0IGlucHV0VGV4dCA9IGlucHV0RmlsZVBhdGgucmVhZFRleHRGaWxlOwoJCWxldCBvdXRwdXRGaWxlUGF0aCA9IGlucHV0RmlsZVBhdGgucmVwbGFjZUV4dGVuc2lvbignLnByZScsICcuc2wnKTsKCQlpbnB1dEZpbGVQYXRoLmhlbHBGcmFnbWVudFByZXByb2Nlc3NvcihvdXRwdXRGaWxlUGF0aCkKCX0=",
  sl.annotateFunction(function (_inputFilePath) {
    /* Statements */
    let _inputText = _readTextFile_1(_inputFilePath);
    let _outputFilePath = _replaceExtension_3(_inputFilePath, ".pre", ".sl");
    return _helpFragmentPreprocessor_2(_inputFilePath, _outputFilePath);
  }, ["inputFilePath"]),
]]);
