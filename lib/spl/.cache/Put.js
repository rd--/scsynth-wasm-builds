_declareTrait_2("@Put", "Put");
_declareMethodList_3(["@Put"], "Put", [[
  ["atAllPutInPlace"],
  ["self", "indices", "anObject"],
  "eyA6c2VsZiA6aW5kaWNlcyA6YW5PYmplY3QgfAoJCWluZGljZXMuZG8geyA6aW5kZXggfAoJCQlwdXQhKHNlbGYsIGluZGV4LCBhbk9iamVjdCkKCQl9OwoJCWFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _indices, _anObject) {
    /* Statements */
    _do_2(
      _indices,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _putInPlace_3(_self, _index, _anObject);
      }, ["index"]),
    );
    return _anObject;
  }, ["self", "indices", "anObject"]),
], [
  ["atAllPutAllInPlace"],
  ["self", "indices", "values"],
  "eyA6c2VsZiA6aW5kaWNlcyA6dmFsdWVzIHwKCQlpbmRpY2VzLndpdGhEbyh2YWx1ZXMpIHsgOmluZGV4IDphbk9iamVjdCB8CgkJCXB1dCEoc2VsZiwgaW5kZXgsIGFuT2JqZWN0KQoJCX07CgkJdmFsdWVzCgl9",
  sl.annotateFunction(function (_self, _indices, _values) {
    /* Statements */
    _withDo_3(
      _indices,
      _values,
      sl.annotateFunction(function (_index, _anObject) {
        /* Statements */
        return _putInPlace_3(_self, _index, _anObject);
      }, ["index", "anObject"]),
    );
    return _values;
  }, ["self", "indices", "values"]),
], [
  ["atIfAbsentPutInPlace"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlsZXQgYW5PYmplY3QgPSBpZkFic2VudCgpOwoJCQlwdXQhKHNlbGYsIGluZGV4LCBhbk9iamVjdCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        let _anObject = _ifAbsent_0();
        return _putInPlace_3(_self, _index, _anObject);
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["atModifyInPlace"],
  ["self", "index", "aFunction/1", "defaultValue"],
  "eyA6c2VsZiA6aW5kZXggOmFGdW5jdGlvbi8xIDpkZWZhdWx0VmFsdWUgfAoJCXNlbGYucHV0ISgKCQkJaW5kZXgsCgkJCWFGdW5jdGlvbigKCQkJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQkJCWRlZmF1bHRWYWx1ZQoJCQkJfQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _aFunction_1, _defaultValue) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _index, _aFunction_1, _defaultValue",
    ); /* Statements */
    return _putInPlace_3(
      _self,
      _index,
      _aFunction_1(
        _atIfAbsent_3(
          _self,
          _index,
          sl.annotateFunction(function () {
            /* Statements */
            return _defaultValue;
          }, []),
        ),
      ),
    );
  }, ["self", "index", "aFunction/1", "defaultValue"]),
], [
  ["atPathPutInPlace"],
  ["self", "indices", "value"],
  "eyA6c2VsZiA6aW5kaWNlcyA6dmFsdWUgfAoJCWxldCBpdGVtID0gc2VsZjsKCQlpbmRpY2VzLmlmRW1wdHkgewoJCQlzZWxmLmVycm9yKCdhdFBhdGhQdXQhOiBlbXB0eSBpbmRpY2VzJykKCQl9IHsKCQkJMS50b0RvKGluZGljZXMuc2l6ZSAtIDEpIHsgOmluZGljZXNJbmRleCB8CgkJCQlsZXQgaW5kZXggPSBpbmRpY2VzW2luZGljZXNJbmRleF07CgkJCQlpdGVtIDo9IGl0ZW1baW5kZXhdCgkJCX07CgkJCXB1dCEoaXRlbSwgaW5kaWNlcy5sYXN0LCB2YWx1ZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _indices, _value) {
    /* Statements */
    let _item = _self;
    return _ifEmpty_3(
      _indices,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "atPathPut!: empty indices");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _hyphenMinus_2(_size_1(_indices), 1n),
          sl.annotateFunction(function (_indicesIndex) {
            /* Statements */
            let _index = _at_2(_indices, _indicesIndex);
            return _item = _at_2(_item, _index);
          }, ["indicesIndex"]),
        );
        return _putInPlace_3(_item, _last_1(_indices), _value);
      }, []),
    );
  }, ["self", "indices", "value"]),
], [
  ["put"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQlsZXQgYW5zd2VyID0gc2VsZi5jb3B5OwoJCWFuc3dlci5wdXQhKGluZGV4LCBhbk9iamVjdCk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    let _answer = _copy_1(_self);
    _putInPlace_3(_answer, _index, _anObject);
    return _answer;
  }, ["self", "index", "anObject"]),
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQFB1dD4+cHV0IScpCgl9",
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Put>>put!");
  }, ["self", "index", "anObject"]),
]]);
