/*  Requires: List Record  */

_declareType_6(
  "Map",
  true,
  "Map",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  [],
  null,
);
_declareMethodList_3(["Map"], "Map", [[
  ["Map", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["comparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPT0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2;
  }, ["self"]),
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZi5rZXlzKCkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.keys());
  }, ["self"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24odmFsdWUsIGtleSwgX3VudXNlZE1hcCkgewoJCQkJX2FGdW5jdGlvbl8yKGtleSwgdmFsdWUpOwoJCQl9CgkJKTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Primitive */
    _self.forEach(
      function (value, key, _unusedMap) {
        _aFunction_2(key, value);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/2"]),
], [
  ["listSubstitutionSystem"],
  ["self", "aList", "anInteger"],
  "eyA6c2VsZiA6YUxpc3QgOmFuSW50ZWdlciB8CgkJbGV0IHJ1bGVzID0gc2VsZi5hc3NvY2lhdGlvbnM7CgkJbGV0IGFuc3dlciA9IFthTGlzdF07CgkJYW5JbnRlZ2VyLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZCEoCgkJCQlzZXF1ZW5jZVJlcGxhY2UoYW5zd2VyLmxhc3QsIHJ1bGVzKQoJCQkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aList, _anInteger) {
    /* Statements */
    let _rules = _associations_1(_self);
    let _answer = [_aList];
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _sequenceReplace_2(_last_1(_answer), _rules),
        );
      }, []),
    );
    return _answer;
  }, ["self", "aList", "anInteger"]),
], [
  ["matrixSubstitutionSystem"],
  ["self", "aMatrix", "anInteger"],
  "eyA6c2VsZiA6YU1hdHJpeCA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW2FNYXRyaXhdOwoJCWFuSW50ZWdlci50aW1lc1JlcGVhdCB7CgkJCWxldCBuZXh0ID0gYW5zd2VyLmxhc3QuZGVlcENvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmW2VhY2hdCgkJCX0uYXJyYXlGbGF0dGVuOwoJCQlhbnN3ZXIuYWRkIShuZXh0KQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aMatrix, _anInteger) {
    /* Statements */
    let _answer = [_aMatrix];
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        let _next = _arrayFlatten_1(
          _deepCollect_2(
            _last_1(_answer),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _at_2(_self, _each);
            }, ["each"]),
          ),
        );
        return _addInPlace_2(_answer, _next);
      }, []),
    );
    return _answer;
  }, ["self", "aMatrix", "anInteger"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJa2V5LmlzSW1tZWRpYXRlLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdNYXA+PnB1dCE6IG5vbi1pbW1lZGlhdGUga2V5JywgW2tleV0pCgkJfTsKCQlzZWxmLnVuY2hlY2tlZFB1dCEoa2V5LCB2YWx1ZSkKCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    _ifFalse_2(
      _isImmediate_1(_key),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Map>>put!: non-immediate key", [_key]);
      }, []),
    );
    return _uncheckedPutInPlace_3(_self, _key, _value);
  }, ["self", "key", "value"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5jbGVhcigpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.clear();
    /* Statements */
    return null;
  }, ["self"]),
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IE1hcCgpOwoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkISh2YWx1ZSAtPiBrZXkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Map_0();
    _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_value, _key),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IE1hcChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Map(_self);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLnNpemUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.size);
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlNYXAvMC5lbXB0eVNwZWNpZXMKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_Map_0);
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ01hcCglKScuZm9ybWF0KFtzZWxmLmtleXNBbmRWYWx1ZXMuc3RvcmVTdHJpbmddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Map(%)", [_storeString_1(_keysAndValues_1(_self))]);
  }, ["self"]),
], [
  ["storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoJ1s6XScsICdbJywgJ10nLCBzdG9yZVN0cmluZy8xLCAnOiAnLCBzdG9yZVN0cmluZy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_7(
      _self,
      "[:]",
      "[",
      "]",
      _storeString_1,
      ": ",
      _storeString_1,
    );
  }, ["self"]),
], [
  ["stringSubstitutionSystem"],
  ["self", "aString", "anInteger"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW2FTdHJpbmddOwoJCWFuSW50ZWdlci50aW1lc1JlcGVhdCB7CgkJCWxldCBuZXh0ID0gW107CgkJCWFuc3dlci5sYXN0LmRvIHsgOmVhY2ggfAoJCQkJbmV4dC5hZGQhKHNlbGZbZWFjaF0pCgkJCX07CgkJCWFuc3dlci5hZGQhKG5leHQuc3RyaW5nQ2F0ZW5hdGUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aString, _anInteger) {
    /* Statements */
    let _answer = [_aString];
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        let _next = [];
        _do_2(
          _last_1(_answer),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_next, _at_2(_self, _each));
          }, ["each"]),
        );
        return _addInPlace_2(_answer, _stringCatenate_1(_next));
      }, []),
    );
    return _answer;
  }, ["self", "aString", "anInteger"]),
], [
  ["substitutionSystem"],
  ["self", "initialCondition", "anInteger"],
  "eyA6c2VsZiA6aW5pdGlhbENvbmRpdGlvbiA6YW5JbnRlZ2VyIHwKCQlpbml0aWFsQ29uZGl0aW9uLmlzU3RyaW5nLmlmIHsKCQkJc2VsZi5zdHJpbmdTdWJzdGl0dXRpb25TeXN0ZW0oaW5pdGlhbENvbmRpdGlvbiwgYW5JbnRlZ2VyKQoJCX0gewoJCQlpbml0aWFsQ29uZGl0aW9uLmlzVmVjdG9yLmlmIHsKCQkJCXNlbGYubGlzdFN1YnN0aXR1dGlvblN5c3RlbShpbml0aWFsQ29uZGl0aW9uLCBhbkludGVnZXIpCgkJCX0gewoJCQkJaW5pdGlhbENvbmRpdGlvbi5pc01hdHJpeC5pZiB7CgkJCQkJc2VsZi5tYXRyaXhTdWJzdGl0dXRpb25TeXN0ZW0oaW5pdGlhbENvbmRpdGlvbiwgYW5JbnRlZ2VyKQoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcignc3Vic3RpdHV0aW9uU3lzdGVtOiBub3Qgc3RyaW5nIG9yIHZlY3RvciBvciBtYXRyaXgnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _initialCondition, _anInteger) {
    /* Statements */
    return _if_3(
      _isString_1(_initialCondition),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringSubstitutionSystem_3(
          _self,
          _initialCondition,
          _anInteger,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isVector_1(_initialCondition),
          sl.annotateFunction(function () {
            /* Statements */
            return _listSubstitutionSystem_3(
              _self,
              _initialCondition,
              _anInteger,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isMatrix_1(_initialCondition),
              sl.annotateFunction(function () {
                /* Statements */
                return _matrixSubstitutionSystem_3(
                  _self,
                  _initialCondition,
                  _anInteger,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "substitutionSystem: not string or vector or matrix",
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "initialCondition", "anInteger"]),
], [
  ["uncheckedMapToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gT2JqZWN0LmZyb21FbnRyaWVzKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.fromEntries(_self);
  }, ["self"]),
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5zZXQoX2tleSwgX3ZhbHVlKTsKCQk+CgkJdmFsdWUKCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self.set(_key, _value);
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZi52YWx1ZXMoKSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.values());
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Map", [[
  ["Map", "listToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJTWFwKCkKCQl9IHsKCQkJc2VsZi5hbnlPbmUuaXNBc3NvY2lhdGlvbi5pZiB7CgkJCQlzZWxmLmFzc29jaWF0aW9uTGlzdFRvTWFwCgkJCX0gewoJCQkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCQkJc2VsZi5tYXRyaXhUb01hcAoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcignTWFwOiBpbnZhbGlkIGxpc3QnKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAssociation_1(_anyOne_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _associationListToMap_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isMatrix_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _matrixToMap_1(_self);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "Map: invalid list");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["associationListToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYuY29sbGVjdCgKCQkJCWtleUFuZFZhbHVlLzEKCQkJKS5tYXRyaXhUb01hcAoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5hc3NvY2lhdGlvbkxpc3RUb01hcCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isAssociationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _matrixToMap_1(_collect_2(_self, _keyAndValue_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>associationListToMap");
      }, []),
    );
  }, ["self"]),
], [
  ["matrixToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBtXSA9IHNlbGYuZGltZW5zaW9uczsKCQkobSA9IDIpLmlmIHsKCQkJc2VsZi5hbGxUcnVlIHsgOmVhY2ggfAoJCQkJZWFjaFsxXS5pc0ltbWVkaWF0ZQoJCQl9OwoJCQlzZWxmLnVuY2hlY2tlZE1hdHJpeFRvTWFwCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+Pm1hdHJpeFRvTWFwJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_dimensions_1(_self), 2n);
    let __SplUnused2 = _at_2(__SplVar1, 1n);
    let _m = _at_2(__SplVar1, 2n);
    return _if_3(
      _equalsSign_2(_m, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        _allTrue_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _isImmediate_1(_at_2(_each, 1n));
          }, ["each"]),
        );
        return _uncheckedMatrixToMap_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>matrixToMap");
      }, []),
    );
  }, ["self"]),
], [
  ["substitutionSystem"],
  ["self", "initialCondition", "anInteger"],
  "eyA6c2VsZiA6aW5pdGlhbENvbmRpdGlvbiA6YW5JbnRlZ2VyIHwKCQlzZWxmLk1hcC5zdWJzdGl0dXRpb25TeXN0ZW0oaW5pdGlhbENvbmRpdGlvbiwgYW5JbnRlZ2VyKQoJfQ==",
  sl.annotateFunction(function (_self, _initialCondition, _anInteger) {
    /* Statements */
    return _substitutionSystem_3(_Map_1(_self), _initialCondition, _anInteger);
  }, ["self", "initialCondition", "anInteger"]),
], [
  ["uncheckedMatrixToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IE1hcChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Map(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Map", [[
  ["Map"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBNYXAoKTsKCQk+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return new Map();
  }, []),
]]);
_declareMethodList_3(["Record"], "Map", [[
  ["Map", "recordToMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IE1hcChPYmplY3QuZW50cmllcyhfc2VsZikpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Map(Object.entries(_self));
  }, ["self"]),
]]);
