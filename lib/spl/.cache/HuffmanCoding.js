sl.addType(
  false,
  "HuffmanCoding",
  "HuffmanCoding",
  ["@Object", "@Store", "@Equal"],
  ["symbolTable", "encoding"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "HuffmanCoding",
);

sl.copyTraitMethodsToType(
  "@Store",
  "HuffmanCoding",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "HuffmanCoding",
);

sl.addMethodToExistingType(
  "HuffmanCoding",
  "HuffmanCoding",
  "decode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _codeTable = _reverse_1(
      _sortByOnInPlace_3(
        _associations_1(_symbolTable_1(_self)),
        _isLess_2,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _size_1(_value_1(_x));
        }, ["x"]),
      ),
    );
    let _codes = _encoding_1(_self);
    let _symbols = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_codes);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _code = _detect_2(
          _codeTable,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _beginsWith_2(_codes, _value_1(_each));
          }, ["each"]),
        );
        _addInPlace_2(_symbols, _key_1(_code));
        return _removeFirstInPlace_2(_codes, _size_1(_value_1(_code)));
      }, []),
    );
    return _symbols;
  }, ["self"]),
  "{ :self |\n\t\tlet codeTable = self.symbolTable.associations.sortByOn!(isLess/2) { :x |\n\t\t\tx.value.size\n\t\t}.reverse;\n\t\tlet codes = self.encoding;\n\t\tlet symbols = [];\n\t\t{\n\t\t\tcodes.isEmpty\n\t\t}.whileFalse {\n\t\t\tlet code = codeTable.detect { :each |\n\t\t\t\tcodes.beginsWith(each.value)\n\t\t\t};\n\t\t\tsymbols.add!(code.key);\n\t\t\tcodes.removeFirst!(code.value.size)\n\t\t};\n\t\tsymbols\n\t}",
);

sl.addMethodToExistingType(
  "HuffmanCoding",
  "HuffmanCoding",
  "decodeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(_decode_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decode.stringJoin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "HuffmanCoding",
  "HuffmanCoding",
  ["symbolTable", "encoding"],
  sl.annotateFunction(function (_symbolTable, _encoding) {
    /* Statements */
    return _initializeSlots_3(_newHuffmanCoding_0(), _symbolTable, _encoding);
  }, ["symbolTable", "encoding"]),
  "{ :symbolTable :encoding |\n\t\tnewHuffmanCoding().initializeSlots(symbolTable, encoding)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Map",
  "HuffmanCoding",
  "HuffmanCoding",
  ["symbolTable", "encoding"],
  sl.annotateFunction(function (_symbolTable, _encoding) {
    /* Statements */
    return _initializeSlots_3(_newHuffmanCoding_0(), _symbolTable, _encoding);
  }, ["symbolTable", "encoding"]),
  "{ :symbolTable :encoding |\n\t\tnewHuffmanCoding().initializeSlots(symbolTable, encoding)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Dictionary",
  "HuffmanCoding",
  "HuffmanCoding",
  ["symbolTable", "encoding"],
  sl.annotateFunction(function (_symbolTable, _encoding) {
    /* Statements */
    return _initializeSlots_3(_newHuffmanCoding_0(), _symbolTable, _encoding);
  }, ["symbolTable", "encoding"]),
  "{ :symbolTable :encoding |\n\t\tnewHuffmanCoding().initializeSlots(symbolTable, encoding)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "HuffmanCoding",
  "huffmanEncode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _huffmanEncode_2(_characters_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tself.characters.huffmanEncode(==)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "HuffmanCoding",
  "huffmanEncode",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _huffmanSymbolTable_1 = sl.annotateFunction(function (_weights) {
      /* Statements */
      let _heap = _Heap_0();
      _do_2(
        _sortedCounts_2(_weights, _comparator_2),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _addInPlace_2(
            _heap,
            _hyphenMinusGreaterThanSign_2(_key_1(_each), [
              _hyphenMinusGreaterThanSign_2(_value_1(_each), []),
            ]),
          );
        }, ["each"]),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_size_1(_heap), 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _low = _removeFirstInPlace_1(_heap);
          let _high = _removeFirstInPlace_1(_heap);
          _do_2(
            _value_1(_low),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _addFirstInPlace_2(_value_1(_each), 0n);
            }, ["each"]),
          );
          _do_2(
            _value_1(_high),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _addFirstInPlace_2(_value_1(_each), 1n);
            }, ["each"]),
          );
          return _addInPlace_2(
            _heap,
            _hyphenMinusGreaterThanSign_2(
              _plusSign_2(_key_1(_low), _key_1(_high)),
              _plusSignPlusSign_2(_value_1(_low), _value_1(_high)),
            ),
          );
        }, []),
      );
      return _Map_1(_value_1(_first_1(_array_1(_heap))));
    }, ["weights"]);
    sl.splArityCheck(
      _huffmanSymbolTable_1,
      1,
      "Initializer: _huffmanSymbolTable_1",
    );
    let _symbolTable = _huffmanSymbolTable_1(_Multiset_2(_self, _comparator_2));
    return _HuffmanCoding_2(
      _symbolTable,
      _catenate_1(_collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _at_2(_symbolTable, _each);
        }, ["each"]),
      )),
    );
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet huffmanSymbolTable = { :weights |\n\t\t\tlet heap = Heap();\n\t\t\tweights.sortedCounts(comparator/2).do { :each |\n\t\t\t\theap.add!(\n\t\t\t\t\teach.key\n\t\t\t\t\t->\n\t\t\t\t\t[each.value -> []]\n\t\t\t\t)\n\t\t\t};\n\t\t\t{\n\t\t\t\theap.size > 1L\n\t\t\t}.whileTrue {\n\t\t\t\tlet low = heap.removeFirst!;\n\t\t\t\tlet high = heap.removeFirst!;\n\t\t\t\tlow.value.do { :each |\n\t\t\t\t\teach.value.addFirst!(0L)\n\t\t\t\t};\n\t\t\t\thigh.value.do { :each |\n\t\t\t\t\teach.value.addFirst!(1L)\n\t\t\t\t};\n\t\t\t\theap.add!(\n\t\t\t\t\t(low.key + high.key)\n\t\t\t\t\t->\n\t\t\t\t\t(low.value ++ high.value)\n\t\t\t\t)\n\t\t\t};\n\t\t\tMap(heap.array.first.value)\n\t\t};\n\t\tlet symbolTable = Multiset(self, comparator/2).huffmanSymbolTable;\n\t\tHuffmanCoding(\n\t\t\tsymbolTable,\n\t\t\tself.collect { :each |\n\t\t\t\tsymbolTable.at(each)\n\t\t\t}.catenate\n\t\t)\n\t}",
);
