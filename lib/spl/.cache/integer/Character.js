_declareTrait_2("@Character", "Character");
_declareMethodList_3(["@Character"], "Character", [[
  ["asciiValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvZGVQb2ludDsKCQkoYyA+IDEyN0wpLmlmIHsKCQkJc2VsZi5lcnJvcignYXNjaWlWYWx1ZTogbm90IGFzY2lpJykKCQl9IHsKCQkJYwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _codePoint_1(_self);
    return _if_3(
      _greaterThanSign_2(_c, 127n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "asciiValue: not ascii");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _c;
      }, []),
    );
  }, ["self"]),
], [
  ["characterRange"],
  ["self", "aCharacter"],
  "eyA6c2VsZiA6YUNoYXJhY3RlciB8CgkJc2VsZi5jb2RlUG9pbnQuY2hhcmFjdGVyUmFuZ2UoCgkJCWFDaGFyYWN0ZXIuY29kZVBvaW50CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aCharacter) {
    /* Statements */
    return _characterRange_2(_codePoint_1(_self), _codePoint_1(_aCharacter));
  }, ["self", "aCharacter"]),
], [
  ["digitValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGludGVnZXJWYWx1ZSA9IHNlbGYuY29kZVBvaW50OwoJCXN5c3RlbS5kaWdpdFZhbHVlVGFibGVbaW50ZWdlclZhbHVlICsgMUxdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _integerValue = _codePoint_1(_self);
    return _at_2(_digitValueTable_1(_system), _plusSign_2(_integerValue, 1n));
  }, ["self"]),
], [
  ["isAlphaNumeric"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0RpZ2l0IHwgewoJCQlzZWxmLmlzTGV0dGVyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isDigit_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLetter_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isApostrophe"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAzOUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 39n);
  }, ["self"]),
], [
  ["isAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPCAxMjhMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSign_2(_codePoint_1(_self), 128n);
  }, ["self"]),
], [
  ["isBlank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NwYWNlIHwgewoJCQlzZWxmLmlzVGFiCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isSpace_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isTab_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isCarriageReturn"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAxM0wKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 13n);
  }, ["self"]),
], [
  ["isDigit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQuaXNCZXR3ZWVuKDQ4TCwgNTdMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 48n, 57n);
  }, ["self"]),
], [
  ["isFormFeed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAxMkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 12n);
  }, ["self"]),
], [
  ["isGraveAccent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSA5NkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 96n);
  }, ["self"]),
], [
  ["isLetter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xvd2VyQ2FzZSB8IHsKCQkJc2VsZi5pc1VwcGVyQ2FzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isLowerCase_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isUpperCase_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isLineFeed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAxMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 10n);
  }, ["self"]),
], [
  ["isLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQuaXNCZXR3ZWVuKDk3TCwgMTIyTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 97n, 122n);
  }, ["self"]),
], [
  ["isPrintableAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQuaXNCZXR3ZWVuKDMyTCwgMTI2TCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 32n, 126n);
  }, ["self"]),
], [
  ["isPunctuation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJTdHJpbmcuaXNQdW5jdHVhdGlvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPunctuation_1(_characterString_1(_self));
  }, ["self"]),
], [
  ["isQuotationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAzNEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 34n);
  }, ["self"]),
], [
  ["isReverseSolidus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSA5MkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 92n);
  }, ["self"]),
], [
  ["isSeparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzEgOSAxMCAxMiAxMyAzMl0uaW5jbHVkZXMoc2VsZi5jb2RlUG9pbnQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2([1n, 9n, 10n, 12n, 13n, 32n], _codePoint_1(_self));
  }, ["self"]),
], [
  ["isSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAzMkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 32n);
  }, ["self"]),
], [
  ["isStartOfHeading"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 1n);
  }, ["self"]),
], [
  ["isTab"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQgPSA5TAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 9n);
  }, ["self"]),
], [
  ["isUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnQuaXNCZXR3ZWVuKDY1TCwgOTBMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 65n, 90n);
  }, ["self"]),
], [
  ["isVowel"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzY1IDY5IDczIDc5IDg1XS5pbmNsdWRlcygKCQkJc2VsZi50b1VwcGVyQ2FzZS5jb2RlUG9pbnQKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2(
      [65n, 69n, 73n, 79n, 85n],
      _codePoint_1(_toUpperCase_1(_self)),
    );
  }, ["self"]),
], [
  ["morseCode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm1vcnNlQ29kZVRhYmxlW3NlbGYuY2hhcmFjdGVyU3RyaW5nXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_morseCodeTable_1(_system), _characterString_1(_self));
  }, ["self"]),
]]);
_declareType_6(
  "Character",
  false,
  "Character",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Character"],
  ["characterString", "codePoint"],
  "String",
);
_declareMethodList_3(["Character"], "Character", [[
  ["Character"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzTGVzc09uKHNlbGYsIGFuT2JqZWN0LCBjb2RlUG9pbnQvMSkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isLessOn_3(_self, _anObject, _codePoint_1);
  }, ["self", "anObject"]),
], [
  ["isSameAs"],
  ["self", "aCharacter"],
  "eyA6c2VsZiA6YUNoYXJhY3RlciB8CgkJKHNlbGYgPT0gYUNoYXJhY3RlcikuaWYgewoJCQl0cnVlCgkJfSB7CgkJCXNlbGYudG9Mb3dlckNhc2UgPT0gYUNoYXJhY3Rlci50b0xvd2VyQ2FzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCharacter) {
    /* Statements */
    return _if_3(
      _equalsSignEqualsSign_2(_self, _aCharacter),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSignEqualsSign_2(
          _toLowerCase_1(_self),
          _toLowerCase_1(_aCharacter),
        );
      }, []),
    );
  }, ["self", "aCharacter"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQ2hhcmFjdGVyICYgewoJCQlzZWxmLmNoYXJhY3RlclN0cmluZyA9IGFuT2JqZWN0LmNoYXJhY3RlclN0cmluZwoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isCharacter_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _characterString_1(_self),
          _characterString_1(_anObject),
        );
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["toLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1VwcGVyQ2FzZS5pZiB7CgkJCUNoYXJhY3RlcihzZWxmLmNvZGVQb2ludCArIDMyTCkKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isUpperCase_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Character_1(_plusSign_2(_codePoint_1(_self), 32n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["toUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xvd2VyQ2FzZS5pZiB7CgkJCUNoYXJhY3RlcihzZWxmLmNvZGVQb2ludCAtIDMyTCkKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isLowerCase_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Character_1(_hyphenMinus_2(_codePoint_1(_self), 32n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2hhcmFjdGVyJyAnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_1(" ");
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Character", [[
  ["Character"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2hhcmFjdGVyKAoJCQlzZWxmLmZyb21Db2RlUG9pbnQsCgkJCUludGVnZXIoc2VsZikKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_2(_fromCodePoint_1(_self), _Integer_1(_self));
  }, ["self"]),
], [
  ["digitCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMEwsIDM1TCkuaWYgewoJCQkoCgkJCQlzZWxmICsgKHNlbGYgPCAxMEwpLmlmIHsKCQkJCQk0OEwKCQkJCX0gewoJCQkJCTU1TAoJCQkJfQoJCQkpLmZyb21Db2RlUG9pbnQKCQl9IHsKCQkJc2VsZi5lcnJvcignZGlnaXRDaGFyYWN0ZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, 0n, 35n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fromCodePoint_1(
          _plusSign_2(
            _self,
            _if_3(
              _lessThanSign_2(_self, 10n),
              sl.annotateFunction(function () {
                /* Statements */
                return 48n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 55n;
              }, []),
            ),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "digitCharacter");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Character", [[
  ["Character"],
  ["self", "codePoint"],
  "eyA6c2VsZiA6Y29kZVBvaW50IHwKCQlzZWxmLmlzQ2hhcmFjdGVyLmlmIHsKCQkJc3lzdGVtLmNoYXJhY3RlckRpY3Rpb25hcnkuYXRJZkFic2VudFB1dCEoc2VsZikgewoJCQkJdW5jaGVja2VkQ2hhcmFjdGVyKAoJCQkJCXNlbGYsCgkJCQkJSW50ZWdlcihjb2RlUG9pbnQpCgkJCQkpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5DaGFyYWN0ZXI6IG5vdCBjaGFyYWN0ZXI/JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _codePoint) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _atIfAbsentPutInPlace_3(
          _characterDictionary_1(_system),
          _self,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedCharacter_2(_self, _Integer_1(_codePoint));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>Character: not character?");
      }, []),
    );
  }, ["self", "codePoint"]),
], [
  ["Character"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2hhcmFjdGVyKAoJCQlzZWxmLAoJCQlzZWxmLmNvZGVQb2ludAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_2(_self, _codePoint_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Cache"], "Character", [[
  ["characterDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NoYXJhY3RlckRpY3Rpb25hcnknKSB7CgkJCVJlY29yZCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "characterDictionary",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
], [
  ["digitValueTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZS5hdElmQWJzZW50UHV0ISgnZGlnaXRWYWx1ZVRhYmxlJykgewoJCQlsZXQgYW5zd2VyID0gTGlzdCgyNTZMLCAtMUwpOwoJCQkwTC50b0RvKDlMKSB7IDppIHwKCQkJCWFuc3dlcls0OEwgKyBpICsgMUxdIDo9IGkKCQkJfTsKCQkJMTBMLnRvRG8oMzVMKSB7IDppIHwKCQkJCWFuc3dlcls1NUwgKyBpICsgMUxdIDo9IGk7CgkJCQlhbnN3ZXJbODdMICsgaSArIDFMXSA6PSBpCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _cache_1(_self),
      "digitValueTable",
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(256n, -1n);
        _toDo_3(
          0n,
          9n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _putInPlace_3(
              _answer,
              _plusSign_2(_plusSign_2(48n, _i), 1n),
              _i,
            );
          }, ["i"]),
        );
        _toDo_3(
          10n,
          35n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            _putInPlace_3(_answer, _plusSign_2(_plusSign_2(55n, _i), 1n), _i);
            return _putInPlace_3(
              _answer,
              _plusSign_2(_plusSign_2(87n, _i), 1n),
              _i,
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["morseCodeTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ21vcnNlQ29kZVRhYmxlJykgewoJCQkoCgkJCQlhOiAnLi0nLCBpOiAnLi4nLCByOiAnLi0uJywKCQkJCWI6ICctLi4uJywgajogJy4tLS0nLCBzOiAnLi4uJywKCQkJCWM6ICctLi0uJywgazogJy0uLScsIHQ6ICctJywKCQkJCWQ6ICctLi4nLCBsOiAnLi0uLicsIHU6ICcuLi0nLAoJCQkJZTogJy4nLCBtOiAnLS0nLCB2OiAnLi4uLScsCgkJCQnDqTogJy4uLS4uJywgbjogJy0uJywgdzogJy4tLScsCgkJCQlmOiAnLi4tLicsIG86ICctLS0nLCB4OiAnLS4uLScsCgkJCQlnOiAnLS0uJywgcDogJy4tLS4nLCB5OiAnLS4tLScsCgkJCQloOiAnLi4uLicsIHE6ICctLS4tJywgejogJy0tLi4nLAoJCQkJJzEnOiAnLi0tLS0nLCAnNic6ICctLi4uLicsCgkJCQknMic6ICcuLi0tLScsICc3JzogJy0tLi4uJywKCQkJCSczJzogJy4uLi0tJywgJzgnOiAnLS0tLi4nLAoJCQkJJzQnOiAnLi4uLi0nLCAnOSc6ICctLS0tLicsCgkJCQknNSc6ICcuLi4uLicsICcwJzogJy0tLS0tJwoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "morseCodeTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["a", ".-"],
          ["i", ".."],
          ["r", ".-."],
          ["b", "-..."],
          ["j", ".---"],
          ["s", "..."],
          ["c", "-.-."],
          ["k", "-.-"],
          ["t", "-"],
          ["d", "-.."],
          ["l", ".-.."],
          ["u", "..-"],
          ["e", "."],
          ["m", "--"],
          ["v", "...-"],
          ["é", "..-.."],
          ["n", "-."],
          ["w", ".--"],
          ["f", "..-."],
          ["o", "---"],
          ["x", "-..-"],
          ["g", "--."],
          ["p", ".--."],
          ["y", "-.--"],
          ["h", "...."],
          ["q", "--.-"],
          ["z", "--.."],
          ["1", ".----"],
          ["6", "-...."],
          ["2", "..---"],
          ["7", "--..."],
          ["3", "...--"],
          ["8", "---.."],
          ["4", "....-"],
          ["9", "----."],
          ["5", "....."],
          ["0", "-----"],
        ]);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Character", [[
  ["equalIgnoringExtraWhitespace"],
  ["a", "b", "f/1"],
  "eyA6YSA6YiA6Zi8xIHwKCQlsZXQgcCA9IGEuc2l6ZTsKCQlsZXQgcSA9IGIuc2l6ZTsKCQlsZXQgaSA9IDFMOwoJCWxldCBqID0gMUw7CgkJbGV0IG1pc21hdGNoID0gZmFsc2U7CgkJbGV0IGlzQXRFbmQgPSBmYWxzZTsKCQl7CgkJCWlzQXRFbmQKCQl9LndoaWxlRmFsc2UgewoJCQkoCgkJCQlhW2ldID0gYltqXSB8IHsKCQkJCQlmKGFbaV0pICYgeyBmKGJbal0pIH0KCQkJCX0KCQkJKS5pZiB7CgkJCQlpIDo9IGkgKyAxTDsKCQkJCWogOj0gaiArIDFMCgkJCX0gewoJCQkJZihiW2pdKS5pZiB7CgkJCQkJaiA6PSBqICsgMUwKCQkJCX0gewoJCQkJCWlzQXRFbmQgOj0gdHJ1ZTsKCQkJCQltaXNtYXRjaCA6PSB0cnVlCgkJCQl9CgkJCX07CgkJCShpID4gcCB8IHsgaiA+IHEgfSkuaWZUcnVlIHsKCQkJCWlzQXRFbmQgOj0gdHJ1ZQoJCQl9CgkJfTsKCQltaXNtYXRjaC5ub3QgJiB7IGkgPj0gcCAmIHsgaiA+PSBxIH0gfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _a, _b, _f_1",
    ); /* Statements */
    let _p = _size_1(_a);
    let _q = _size_1(_b);
    let _i = 1n;
    let _j = 1n;
    let _mismatch = false;
    let _isAtEnd = false;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isAtEnd;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _if_3(
          _verticalLine_2(
            _equalsSign_2(_at_2(_a, _i), _at_2(_b, _j)),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _f_1(_at_2(_a, _i)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _f_1(_at_2(_b, _j));
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_j, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _f_1(_at_2(_b, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _j = _plusSign_2(_j, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _isAtEnd = true;
                return _mismatch = true;
              }, []),
            );
          }, []),
        );
        return _ifTrue_2(
          _verticalLine_2(
            _greaterThanSign_2(_i, _p),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSign_2(_j, _q);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _isAtEnd = true;
          }, []),
        );
      }, []),
    );
    return _ampersand_2(
      _not_1(_mismatch),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_i, _p),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_j, _q);
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "f/1"]),
]]);
