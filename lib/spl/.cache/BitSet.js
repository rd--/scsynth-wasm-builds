/*  Requires: ByteArray  */

sl.addType(
  false,
  "BitSet",
  "BitSet",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
  ],
  ["bytes", "capacity", "tally"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Store",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Do",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Add",
  "BitSet",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "BitSet",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _positionVector_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.positionVector\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitSetToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _positionVector_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.positionVector\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "String",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _ascii = _ByteArray_2(_capacity_1(_self), 0n);
    _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(
          _ascii,
          _plusSign_2(_index, 1n),
          _plusSign_2(48n, _each),
        );
      }, ["each", "index"]),
    );
    return _asciiString_1(_ascii);
  }, ["self"]),
  "{ :self |\n\t\tlet ascii = ByteArray(self.capacity, 0L);\n\t\tself.bitsWithIndexDo { :each :index |\n\t\t\tascii[index + 1L] := 48L + each\n\t\t};\n\t\tascii.asciiString\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitSetToString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _ascii = _ByteArray_2(_capacity_1(_self), 0n);
    _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(
          _ascii,
          _plusSign_2(_index, 1n),
          _plusSign_2(48n, _each),
        );
      }, ["each", "index"]),
    );
    return _asciiString_1(_ascii);
  }, ["self"]),
  "{ :self |\n\t\tlet ascii = ByteArray(self.capacity, 0L);\n\t\tself.bitsWithIndexDo { :each :index |\n\t\t\tascii[index + 1L] := 48L + each\n\t\t};\n\t\tascii.asciiString\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "addInPlace",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isIntegerValuedNumber_1(_anInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_includes_2(_self, _anInteger));
          }, []),
        );
      }, []),
    );
    _setBitAt_2(_self, _anInteger);
    return _anInteger;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.assert {\n\t\t\tanInteger.isIntegerValuedNumber & {\n\t\t\t\tself.includes(anInteger).not\n\t\t\t}\n\t\t};\n\t\tself.setBitAt(anInteger);\n\t\tanInteger\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitAt",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _byteIndex = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _bitIndex = _hyphenMinus_2(0n, _bitAnd_2(_anInteger, 7n));
    return _bitAnd_2(
      _bitShift_2(_at_2(_bytes_1(_self), _byteIndex), _bitIndex),
      1n,
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet byteIndex = anInteger.bitShift(-3L) + 1L;\n\t\tlet bitIndex = 0L - anInteger.bitAnd(7L);\n\t\tself.bytes[byteIndex].bitShift(bitIndex).bitAnd(1L)\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "at",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _byteIndex = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _bitIndex = _hyphenMinus_2(0n, _bitAnd_2(_anInteger, 7n));
    return _bitAnd_2(
      _bitShift_2(_at_2(_bytes_1(_self), _byteIndex), _bitIndex),
      1n,
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet byteIndex = anInteger.bitShift(-3L) + 1L;\n\t\tlet bitIndex = 0L - anInteger.bitAnd(7L);\n\t\tself.bytes[byteIndex].bitShift(bitIndex).bitAnd(1L)\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _bitsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _plusSign_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = 0L;\n\t\tself.bitsDo { :each |\n\t\t\tanswer := answer + each\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitNot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_self, _index, _hyphenMinus_2(1n, _each));
      }, ["each", "index"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.bitsWithIndexDo { :each :index |\n\t\t\tself[index] := 1L - each\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitPutInPlace",
  ["self", "anInteger", "aBit"],
  sl.annotateFunction(function (_self, _anInteger, _aBit) {
    /* Statements */
    _caseOf_2(_aBit, [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _clearBitAt_2(_self, _anInteger);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _setBitAt_2(_self, _anInteger);
        }, []),
      ),
    ]);
    return _aBit;
  }, ["self", "anInteger", "aBit"]),
  "{ :self :anInteger :aBit |\n\t\taBit.caseOf(\n\t\t\t[\n\t\t\t\t0L -> { self.clearBitAt(anInteger) },\n\t\t\t\t1L -> { self.setBitAt(anInteger) }\n\t\t\t]\n\t\t);\n\t\taBit\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "putInPlace",
  ["self", "anInteger", "aBit"],
  sl.annotateFunction(function (_self, _anInteger, _aBit) {
    /* Statements */
    _caseOf_2(_aBit, [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _clearBitAt_2(_self, _anInteger);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _setBitAt_2(_self, _anInteger);
        }, []),
      ),
    ]);
    return _aBit;
  }, ["self", "anInteger", "aBit"]),
  "{ :self :anInteger :aBit |\n\t\taBit.caseOf(\n\t\t\t[\n\t\t\t\t0L -> { self.clearBitAt(anInteger) },\n\t\t\t\t1L -> { self.setBitAt(anInteger) }\n\t\t\t]\n\t\t);\n\t\taBit\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitVector",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _items_2(_self, _bitsDo_2);
  }, ["self"]),
  "{ :self |\n\t\tself.items(bitsDo/2)\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitsDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(
      _indices_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_1(_bitAt_2(_self, _index));
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.indices.do { :index |\n\t\t\taBlock(self.bitAt(index))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "bitsWithIndexDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _do_2(
      _indices_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_2(_bitAt_2(_self, _index), _index);
      }, ["index"]),
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.indices.do { :index |\n\t\t\taBlock(self.bitAt(index), index)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "boxNotation",
  ["self", "zeroOne"],
  sl.annotateFunction(function (_self, _zeroOne) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_collect_2(_zeroOne, _codePoint_1), 2n);
    let _zeroCode = _at_2(__SplVar1, 1n);
    let _oneCode = _at_2(__SplVar1, 2n);
    let _unicode = _List_2(_capacity_1(_self), _zeroCode);
    _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_each, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_unicode, _plusSign_2(_index, 1n), _oneCode);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _utf16String_1(_unicode);
  }, ["self", "zeroOne"]),
  "{ :self :zeroOne |\n\t\tlet [zeroCode, oneCode] = zeroOne.collect(codePoint/1);\n\t\tlet unicode = List(self.capacity, zeroCode);\n\t\tself.bitsWithIndexDo { :each :index |\n\t\t\t(each = 1L).ifTrue {\n\t\t\t\tunicode[index + 1L] := oneCode\n\t\t\t}\n\t\t};\n\t\tunicode.utf16String\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "boxNotation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boxNotation_2(_self, ["◻", "◼"]);
  }, ["self"]),
  "{ :self |\n\t\tself.boxNotation(['◻' '◼'])\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "clearBitAt",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _byteIndex = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _value = _at_2(_bytes_1(_self), _byteIndex);
    let _mask = _bitShift_2(1n, _bitAnd_2(_anInteger, 7n));
    let _newValue = _hyphenMinus_2(_bitOr_2(_value, _mask), _mask);
    return _if_3(
      _equalsSign_2(_newValue, _value),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_bytes_1(_self), _byteIndex, _newValue);
        _tallyMutateInPlace_2(_self, _hyphenMinus_2(_tally_1(_self), 1n));
        return true;
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet byteIndex = anInteger.bitShift(-3L) + 1L;\n\t\tlet value = self.bytes[byteIndex];\n\t\tlet mask = 1L.bitShift(anInteger.bitAnd(7L));\n\t\tlet newValue = value.bitOr(mask) - mask;\n\t\t(newValue = value).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tself.bytes[byteIndex] := newValue;\n\t\t\tself.tally := self.tally - 1L;\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "complement",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _copy_1(_self);
    _bitNot_1(_answer);
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self.copy;\n\t\tanswer.bitNot;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "includeInPlace",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _setBitAt_2(_self, _anInteger);
    return _anInteger;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.setBitAt(anInteger);\n\t\tanInteger\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "includes",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAt_2(_self, _anInteger), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.includesIndex(anInteger).if {\n\t\t\tself.bitAt(anInteger) = 1L\n\t\t} {\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "includesIndex",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(0n, _anInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_anInteger, _capacity_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tanInteger.isIntegerValuedNumber & {\n\t\t\t0L <= anInteger & {\n\t\t\t\tanInteger < self.capacity\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "indices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(0n, _hyphenMinus_2(_capacity_1(_self), 1n));
  }, ["self"]),
  "{ :self |\n\t\t0L.to(self.capacity - 1L)\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_tally_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.tally = 0L\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isBitSet_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_anObject), _tally_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_bytes_1(_anObject), _bytes_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isBitSet & {\n\t\t\tanObject.size = self.tally & {\n\t\t\t\tanObject.bytes = self.bytes\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isBitSet_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_anObject), _tally_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_bytes_1(_anObject), _bytes_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isBitSet & {\n\t\t\tanObject.size = self.tally & {\n\t\t\t\tanObject.bytes = self.bytes\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "occurrencesOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _boole_1(_includes_2(_self, _anObject));
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.includes(anObject).boole\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "positionVector",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _items_2(_self, _positionsDo_2);
  }, ["self"]),
  "{ :self |\n\t\tself.items(positionsDo/2)\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "positionsDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _remainingBits = _tally_1(_self);
    let _lowBits = _lowBitPerByteTable_1(_system);
    return _toDo_3(
      1n,
      _size_1(_bytes_1(_self)),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(1n, _remainingBits),
          sl.annotateFunction(function () {
            /* Statements */
            let _byte = _at_2(_bytes_1(_self), _index);
            return _ifFalse_2(
              _equalsSign_2(_byte, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                let _byteOffset = _hyphenMinus_2(_bitShift_2(_index, 3n), 9n);
                return _whileFalse_1(sl.annotateFunction(function () {
                  /* Statements */
                  _aBlock_1(_plusSign_2(_at_2(_lowBits, _byte), _byteOffset));
                  _remainingBits = _hyphenMinus_2(_remainingBits, 1n);
                  _byte = _bitAnd_2(_byte, _hyphenMinus_2(_byte, 1n));
                  return _equalsSign_2(_byte, 0n);
                }, []));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet remainingBits = self.tally;\n\t\tlet lowBits = system.lowBitPerByteTable;\n\t\t1L.toDo(self.bytes.size) { :index |\n\t\t\t(1L <= remainingBits).if {\n\t\t\t\tlet byte = self.bytes[index];\n\t\t\t\t(byte = 0L).ifFalse {\n\t\t\t\t\tlet byteOffset = index.bitShift(3L) - 9L;\n\t\t\t\t\t{\n\t\t\t\t\t\taBlock(lowBits[byte] + byteOffset);\n\t\t\t\t\t\tremainingBits := remainingBits - 1L;\n\t\t\t\t\t\tbyte := byte.bitAnd(byte - 1L);\n\t\t\t\t\t\tbyte = 0L\n\t\t\t\t\t}.whileFalse\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tself\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bytesMutateInPlace_2(_self, _copy_1(_bytes_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.bytes := self.bytes.copy\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _if_2(
      _greaterThanSign_2(_tally, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _atAllPutInPlace_2(_bytes_1(_self), 0n);
        return _tallyMutateInPlace_2(_self, 0n);
      }, []),
    );
    return null;
  }, ["self"]),
  "{ :self |\n\t\t(tally > 0L).if {\n\t\t\tself.bytes.atAllPut!(0L);\n\t\t\tself.tally := 0L\n\t\t};\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "removeIfAbsentInPlace",
  ["self", "anInteger", "absentBlock/0"],
  sl.annotateFunction(function (_self, _anInteger, _absentBlock_0) {
    sl.splArityCheck(
      _absentBlock_0,
      0,
      "Block definition: _self, _anInteger, _absentBlock_0",
    ); /* Statements */
    return _if_3(
      _clearBitAt_2(_self, _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _anInteger;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _absentBlock_0();
      }, []),
    );
  }, ["self", "anInteger", "absentBlock/0"]),
  "{ :self :anInteger :absentBlock/0 |\n\t\tself.clearBitAt(anInteger).if {\n\t\t\tanInteger\n\t\t} {\n\t\t\tabsentBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "setBitAt",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _index = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _value = _at_2(_bytes_1(_self), _index);
    let _newValue = _bitOr_2(
      _bitShift_2(1n, _bitAnd_2(_anInteger, 7n)),
      _value,
    );
    return _if_3(
      _equalsSign_2(_newValue, _value),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_bytes_1(_self), _index, _newValue);
        _tallyMutateInPlace_2(_self, _plusSign_2(_tally_1(_self), 1n));
        return true;
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet index = anInteger.bitShift(-3L) + 1L;\n\t\tlet value = self.bytes[index];\n\t\tlet newValue = 1L.bitShift(anInteger.bitAnd(7L)).bitOr(value);\n\t\t(newValue = value).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tself.bytes[index] := newValue;\n\t\t\tself.tally := self.tally + 1L;\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tally_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.tally\n\t}",
);

sl.addMethodToExistingType(
  "BitSet",
  "BitSet",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("BitSet(%, %)", [
      _concisePrintString_1(_positionVector_1(_self)),
      _capacity_1(_self),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t'BitSet(%, %)'.format(\n\t\t\t[\n\t\t\t\tself.positionVector.concisePrintString,\n\t\t\t\tself.capacity\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "BitSet",
  "BitSet",
  ["capacity"],
  sl.annotateFunction(function (_capacity) {
    /* Statements */
    let _byteCount = _min_2(
      _capacity,
      _plusSign_2(_solidusSolidus_2(_capacity, 8n), 1n),
    );
    return _initializeSlots_4(
      _newBitSet_0(),
      _ByteArray_2(_byteCount, 0n),
      _capacity,
      0n,
    );
  }, ["capacity"]),
  "{ :capacity |\n\t\tlet byteCount = capacity.min(capacity // 8L + 1L);\n\t\tnewBitSet().initializeSlots(\n\t\t\tByteArray(byteCount, 0L),\n\t\t\tcapacity,\n\t\t\t0L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "BitSet",
  "BitSet",
  ["capacity"],
  sl.annotateFunction(function (_capacity) {
    /* Statements */
    let _byteCount = _min_2(
      _capacity,
      _plusSign_2(_solidusSolidus_2(_capacity, 8n), 1n),
    );
    return _initializeSlots_4(
      _newBitSet_0(),
      _ByteArray_2(_byteCount, 0n),
      _capacity,
      0n,
    );
  }, ["capacity"]),
  "{ :capacity |\n\t\tlet byteCount = capacity.min(capacity // 8L + 1L);\n\t\tnewBitSet().initializeSlots(\n\t\t\tByteArray(byteCount, 0L),\n\t\t\tcapacity,\n\t\t\t0L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "BitSet",
  "BitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBitVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _BitSet_1(_size_1(_self));
        _withIndexDo_2(
          _self,
          sl.annotateFunction(function (_each, _index) {
            /* Statements */
            return _ifTrue_2(
              _isOne_1(_each),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, _hyphenMinus_2(_index, 1n));
              }, []),
            );
          }, ["each", "index"]),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "BitSet: not bit vector");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBitVector.if {\n\t\t\tlet answer = BitSet(self.size);\n\t\t\tself.withIndexDo { :each :index |\n\t\t\t\teach.isOne.ifTrue {\n\t\t\t\t\tanswer.add!(index - 1L)\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer\n\t\t} {\n\t\t\tself.error('BitSet: not bit vector')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "BitSet",
  "BitSet",
  ["self", "capacity"],
  sl.annotateFunction(function (_self, _capacity) {
    /* Statements */
    let _answer = _BitSet_1(_capacity);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "capacity"]),
  "{ :self :capacity |\n\t\tlet answer = BitSet(capacity);\n\t\tanswer.addAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "BitSet",
  "BitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseBitSet_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.parseBitSet\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "BitSet",
  "parseBitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBitVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _BitSet_1(_hyphenMinus_2(_codePoints_1(_self), 48n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseBitSet: not bit vector");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBitVector.if {\n\t\t\tBitSet(self.codePoints - 48L)\n\t\t} {\n\t\t\tself.error('String>>parseBitSet: not bit vector')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "BitSet",
  "BitSet",
  ["self", "capacity"],
  sl.annotateFunction(function (_self, _capacity) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_asterisk_2(_size_1(_self), 8n), _capacity),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ByteArray>>BitSet: incorrect capacity");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_4(
          _newBitSet_0(),
          _self,
          _capacity,
          _bitCount_1(_self),
        );
      }, []),
    );
  }, ["self", "capacity"]),
  "{ :self :capacity |\n\t\t(self.size * 8L != capacity).if {\n\t\t\tself.error('ByteArray>>BitSet: incorrect capacity')\n\t\t} {\n\t\t\tnewBitSet().initializeSlots(\n\t\t\t\tself,\n\t\t\t\tcapacity,\n\t\t\t\tself.bitCount\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ByteArray",
  "BitSet",
  "BitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BitSet_2(_self, _asterisk_2(_size_1(_self), 8n));
  }, ["self"]),
  "{ :self |\n\t\tBitSet(self, self.size * 8L)\n\t}",
);
