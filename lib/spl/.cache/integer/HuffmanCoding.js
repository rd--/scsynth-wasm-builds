_declareType_6(
  "HuffmanCoding",
  false,
  "HuffmanCoding",
  ["@Object", "@Store", "@Equal"],
  ["symbolTable", "encoding"],
  null,
);
_declareMethodList_3(["HuffmanCoding"], "HuffmanCoding", [[
  ["decode"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNvZGVUYWJsZSA9IHNlbGYuc3ltYm9sVGFibGUuYXNzb2NpYXRpb25zLnNvcnRCeU9uIShpc0xlc3MvMikgeyA6eCB8CgkJCXgudmFsdWUuc2l6ZQoJCX0ucmV2ZXJzZTsKCQlsZXQgY29kZXMgPSBzZWxmLmVuY29kaW5nOwoJCWxldCBzeW1ib2xzID0gW107CgkJewoJCQljb2Rlcy5pc0VtcHR5CgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IGNvZGUgPSBjb2RlVGFibGUuZGV0ZWN0IHsgOmVhY2ggfAoJCQkJY29kZXMuYmVnaW5zV2l0aChlYWNoLnZhbHVlKQoJCQl9OwoJCQlzeW1ib2xzLmFkZCEoY29kZS5rZXkpOwoJCQljb2Rlcy5yZW1vdmVGaXJzdCEoY29kZS52YWx1ZS5zaXplKQoJCX07CgkJc3ltYm9scwoJfQ==",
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
], [
  ["decodeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNvZGUuc3RyaW5nSm9pbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(_decode_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Record", "Map", "Dictionary"], "HuffmanCoding", [[
  ["HuffmanCoding"],
  ["symbolTable", "encoding"],
  "eyA6c3ltYm9sVGFibGUgOmVuY29kaW5nIHwKCQluZXdIdWZmbWFuQ29kaW5nKCkuaW5pdGlhbGl6ZVNsb3RzKHN5bWJvbFRhYmxlLCBlbmNvZGluZykKCX0=",
  sl.annotateFunction(function (_symbolTable, _encoding) {
    /* Statements */
    return _initializeSlots_3(_newHuffmanCoding_0(), _symbolTable, _encoding);
  }, ["symbolTable", "encoding"]),
]]);
_declareMethodList_3(["String"], "HuffmanCoding", [[
  ["huffmanEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmh1ZmZtYW5FbmNvZGUoPT0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _huffmanEncode_2(_characters_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "HuffmanCoding", [[
  ["huffmanEncode"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgaHVmZm1hblN5bWJvbFRhYmxlID0geyA6d2VpZ2h0cyB8CgkJCWxldCBoZWFwID0gSGVhcCgpOwoJCQl3ZWlnaHRzLnNvcnRlZENvdW50cyhjb21wYXJhdG9yLzIpLmRvIHsgOmVhY2ggfAoJCQkJaGVhcC5hZGQhKAoJCQkJCWVhY2gua2V5CgkJCQkJLT4KCQkJCQlbZWFjaC52YWx1ZSAtPiBbXV0KCQkJCSkKCQkJfTsKCQkJewoJCQkJaGVhcC5zaXplID4gMUwKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IGxvdyA9IGhlYXAucmVtb3ZlRmlyc3QhOwoJCQkJbGV0IGhpZ2ggPSBoZWFwLnJlbW92ZUZpcnN0ITsKCQkJCWxvdy52YWx1ZS5kbyB7IDplYWNoIHwKCQkJCQllYWNoLnZhbHVlLmFkZEZpcnN0ISgwTCkKCQkJCX07CgkJCQloaWdoLnZhbHVlLmRvIHsgOmVhY2ggfAoJCQkJCWVhY2gudmFsdWUuYWRkRmlyc3QhKDFMKQoJCQkJfTsKCQkJCWhlYXAuYWRkISgKCQkJCQkobG93LmtleSArIGhpZ2gua2V5KQoJCQkJCS0+CgkJCQkJKGxvdy52YWx1ZSArKyBoaWdoLnZhbHVlKQoJCQkJKQoJCQl9OwoJCQlNYXAoaGVhcC5hcnJheS5maXJzdC52YWx1ZSkKCQl9OwoJCWxldCBzeW1ib2xUYWJsZSA9IE11bHRpc2V0KHNlbGYsIGNvbXBhcmF0b3IvMikuaHVmZm1hblN5bWJvbFRhYmxlOwoJCUh1ZmZtYW5Db2RpbmcoCgkJCXN5bWJvbFRhYmxlLAoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzeW1ib2xUYWJsZS5hdChlYWNoKQoJCQl9LmNhdGVuYXRlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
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
]]);
