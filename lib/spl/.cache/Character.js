sl.addTrait("@Character", "Character");

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "asciiValue",
  ["self"],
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
  "{ :self |\n\t\tlet c = self.codePoint;\n\t\t(c > 127L).if {\n\t\t\tself.error('asciiValue: not ascii')\n\t\t} {\n\t\t\tc\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "characterRange",
  ["self", "aCharacter"],
  sl.annotateFunction(function (_self, _aCharacter) {
    /* Statements */
    return _characterRange_2(_codePoint_1(_self), _codePoint_1(_aCharacter));
  }, ["self", "aCharacter"]),
  "{ :self :aCharacter |\n\t\tself.codePoint.characterRange(\n\t\t\taCharacter.codePoint\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "digitValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _integerValue = _codePoint_1(_self);
    return _at_2(_digitValueTable_1(_system), _plusSign_2(_integerValue, 1n));
  }, ["self"]),
  "{ :self |\n\t\tlet integerValue = self.codePoint;\n\t\tsystem.digitValueTable[integerValue + 1L]\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isAlphaNumeric",
  ["self"],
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
  "{ :self |\n\t\tself.isDigit | {\n\t\t\tself.isLetter\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isApostrophe",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 39n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 39L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isAscii",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSign_2(_codePoint_1(_self), 128n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint < 128L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isBlank",
  ["self"],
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
  "{ :self |\n\t\tself.isSpace | {\n\t\t\tself.isTab\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isCarriageReturn",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 13n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 13L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isDigit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 48n, 57n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint.isBetween(48L, 57L)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isFormFeed",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 12n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 12L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isGraveAccent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 96n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 96L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isLetter",
  ["self"],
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
  "{ :self |\n\t\tself.isLowerCase | {\n\t\t\tself.isUpperCase\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isLineFeed",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 10L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isLowerCase",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 97n, 122n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint.isBetween(97L, 122L)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isPrintableAscii",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 32n, 126n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint.isBetween(32L, 126L)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isPunctuation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPunctuation_1(_characterString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.characterString.isPunctuation\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isQuotationMark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 34n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 34L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isReverseSolidus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 92n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 92L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isSeparator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2([1n, 9n, 10n, 12n, 13n, 32n], _codePoint_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t[1 9 10 12 13 32].includes(self.codePoint)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isSpace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 32n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 32L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isStartOfHeading",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 1L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isTab",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_codePoint_1(_self), 9n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint = 9L\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isUpperCase",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_codePoint_1(_self), 65n, 90n);
  }, ["self"]),
  "{ :self |\n\t\tself.codePoint.isBetween(65L, 90L)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "isVowel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2(
      [65n, 69n, 73n, 79n, 85n],
      _codePoint_1(_toUpperCase_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\t[65 69 73 79 85].includes(\n\t\t\tself.toUpperCase.codePoint\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Character",
  "Character",
  "morseCode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_morseCodeTable_1(_system), _characterString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.morseCodeTable[self.characterString]\n\t}",
);

sl.addType(
  false,
  "Character",
  "Character",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Character"],
  ["characterString", "codePoint"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Character",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Character",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Character",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Character",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Character",
);

sl.copyTraitMethodsToType(
  "@Character",
  "Character",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "Character",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisIdentical(self, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisIdentical(self, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "isLess",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isLessOn_3(_self, _anObject, _codePoint_1);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisLessOn(self, anObject, codePoint/1)\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "lessThanSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isLessOn_3(_self, _anObject, _codePoint_1);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisLessOn(self, anObject, codePoint/1)\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "isSameAs",
  ["self", "aCharacter"],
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
  "{ :self :aCharacter |\n\t\t(self == aCharacter).if {\n\t\t\ttrue\n\t\t} {\n\t\t\tself.toLowerCase == aCharacter.toLowerCase\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "isSimilar",
  ["self", "anObject"],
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
  "{ :self :anObject |\n\t\tanObject.isCharacter & {\n\t\t\tself.characterString = anObject.characterString\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "tilde",
  ["self", "anObject"],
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
  "{ :self :anObject |\n\t\tanObject.isCharacter & {\n\t\t\tself.characterString = anObject.characterString\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "toLowerCase",
  ["self"],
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
  "{ :self |\n\t\tself.isUpperCase.if {\n\t\t\tCharacter(self.codePoint + 32L)\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "toUpperCase",
  ["self"],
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
  "{ :self |\n\t\tself.isLowerCase.if {\n\t\t\tCharacter(self.codePoint - 32L)\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Character",
  "Character",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_1(" ");
  }, ["self"]),
  "{ :self |\n\t\tCharacter' '\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Character",
  "Character",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_2(_fromCodePoint_1(_self), _Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCharacter(\n\t\t\tself.fromCodePoint,\n\t\t\tInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Character",
  "Character",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_2(_fromCodePoint_1(_self), _Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCharacter(\n\t\t\tself.fromCodePoint,\n\t\t\tInteger(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Character",
  "digitCharacter",
  ["self"],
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
  "{ :self |\n\t\tself.isBetween(0L, 35L).if {\n\t\t\t(\n\t\t\t\tself + (self < 10L).if {\n\t\t\t\t\t48L\n\t\t\t\t} {\n\t\t\t\t\t55L\n\t\t\t\t}\n\t\t\t).fromCodePoint\n\t\t} {\n\t\t\tself.error('digitCharacter')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Character",
  "digitCharacter",
  ["self"],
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
  "{ :self |\n\t\tself.isBetween(0L, 35L).if {\n\t\t\t(\n\t\t\t\tself + (self < 10L).if {\n\t\t\t\t\t48L\n\t\t\t\t} {\n\t\t\t\t\t55L\n\t\t\t\t}\n\t\t\t).fromCodePoint\n\t\t} {\n\t\t\tself.error('digitCharacter')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Character",
  "Character",
  ["self", "codePoint"],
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
            return _initializeSlots_3(
              _newCharacter_0(),
              _self,
              _Integer_1(_codePoint),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>Character: not character?");
      }, []),
    );
  }, ["self", "codePoint"]),
  "{ :self :codePoint |\n\t\tself.isCharacter.if {\n\t\t\tsystem.characterDictionary.atIfAbsentPut!(self) {\n\t\t\t\tnewCharacter().initializeSlots(\n\t\t\t\t\tself,\n\t\t\t\t\tInteger(codePoint)\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\tself.error('String>>Character: not character?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Character",
  "Character",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Character_2(_self, _codePoint_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCharacter(\n\t\t\tself,\n\t\t\tself.codePoint\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Character",
  "characterDictionary",
  ["self"],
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
  "{ :self |\n\t\tself.cached('characterDictionary') {\n\t\t\tRecord()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Character",
  "digitValueTable",
  ["self"],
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
  "{ :self |\n\t\tself.cache.atIfAbsentPut!('digitValueTable') {\n\t\t\tlet answer = List(256L, -1L);\n\t\t\t0L.toDo(9L) { :i |\n\t\t\t\tanswer[48L + i + 1L] := i\n\t\t\t};\n\t\t\t10L.toDo(35L) { :i |\n\t\t\t\tanswer[55L + i + 1L] := i;\n\t\t\t\tanswer[87L + i + 1L] := i\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Character",
  "morseCodeTable",
  ["self"],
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
  "{ :self |\n\t\tself.cached('morseCodeTable') {\n\t\t\t(\n\t\t\t\ta: '.-', i: '..', r: '.-.',\n\t\t\t\tb: '-...', j: '.---', s: '...',\n\t\t\t\tc: '-.-.', k: '-.-', t: '-',\n\t\t\t\td: '-..', l: '.-..', u: '..-',\n\t\t\t\te: '.', m: '--', v: '...-',\n\t\t\t\té: '..-..', n: '-.', w: '.--',\n\t\t\t\tf: '..-.', o: '---', x: '-..-',\n\t\t\t\tg: '--.', p: '.--.', y: '-.--',\n\t\t\t\th: '....', q: '--.-', z: '--..',\n\t\t\t\t'1': '.----', '6': '-....',\n\t\t\t\t'2': '..---', '7': '--...',\n\t\t\t\t'3': '...--', '8': '---..',\n\t\t\t\t'4': '....-', '9': '----.',\n\t\t\t\t'5': '.....', '0': '-----'\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Character",
  "equalIgnoringExtraWhitespace",
  ["a", "b", "f/1"],
  sl.annotateFunction(function (_a, _b, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _a, _b, _f_1",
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
  "{ :a :b :f/1 |\n\t\tlet p = a.size;\n\t\tlet q = b.size;\n\t\tlet i = 1L;\n\t\tlet j = 1L;\n\t\tlet mismatch = false;\n\t\tlet isAtEnd = false;\n\t\t{\n\t\t\tisAtEnd\n\t\t}.whileFalse {\n\t\t\t(\n\t\t\t\ta[i] = b[j] | {\n\t\t\t\t\tf(a[i]) & { f(b[j]) }\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\ti := i + 1L;\n\t\t\t\tj := j + 1L\n\t\t\t} {\n\t\t\t\tf(b[j]).if {\n\t\t\t\t\tj := j + 1L\n\t\t\t\t} {\n\t\t\t\t\tisAtEnd := true;\n\t\t\t\t\tmismatch := true\n\t\t\t\t}\n\t\t\t};\n\t\t\t(i > p | { j > q }).ifTrue {\n\t\t\t\tisAtEnd := true\n\t\t\t}\n\t\t};\n\t\tmismatch.not & { i >= p & { j >= q } }\n\t}",
);
