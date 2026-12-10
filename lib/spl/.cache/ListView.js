_declareType_6(
  "ListView",
  false,
  "ListView",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  ["collection", "startIndex", "endIndex", "referenceIndex"],
  "List",
);
_declareMethodList_3(["ListView"], "ListView", [[
  ["List", "listViewToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb2xsZWN0aW9uCgkJLmNvcHlGcm9tVG8oc2VsZi5zdGFydEluZGV4LCBzZWxmLmVuZEluZGV4KQoJCS5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(
      _copyFromTo_3(
        _collection_1(_self),
        _startIndex_1(_self),
        _endIndex_1(_self),
      ),
    );
  }, ["self"]),
], [
  ["ListView", "listViewToListView"],
  ["self", "startIndex", "endIndex", "referenceIndex"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggOnJlZmVyZW5jZUluZGV4IHwKCQlMaXN0VmlldygKCQkJc2VsZi5jb2xsZWN0aW9uLAoJCQlzZWxmLnN0YXJ0SW5kZXggKyBzdGFydEluZGV4IC0gMSwKCQkJc2VsZi5zdGFydEluZGV4ICsgZW5kSW5kZXggLSAxLAoJCQlyZWZlcmVuY2VJbmRleAoJCSkKCX0=",
  sl.annotateFunction(
    function (_self, _startIndex, _endIndex, _referenceIndex) {
      /* Statements */
      return _ListView_4(
        _collection_1(_self),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _startIndex), 1n),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _endIndex), 1n),
        _referenceIndex,
      );
    },
    ["self", "startIndex", "endIndex", "referenceIndex"],
  ),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlzZWxmLmNvbGxlY3Rpb25baW5kZXggKyBzZWxmLnN0YXJ0SW5kZXggLSBzZWxmLnJlZmVyZW5jZUluZGV4XQoJCX0gewoJCQlpZkFic2VudCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(
          _collection_1(_self),
          _hyphenMinus_2(
            _plusSign_2(_index, _startIndex_1(_self)),
            _referenceIndex_1(_self),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["copyFromTo"],
  ["self", "from", "to"],
  "eyA6c2VsZiA6ZnJvbSA6dG8gfAoJCUxpc3RWaWV3KHNlbGYsIGZyb20sIHRvLCBzZWxmLnJlZmVyZW5jZUluZGV4KQoJfQ==",
  sl.annotateFunction(function (_self, _from, _to) {
    /* Statements */
    return _ListView_4(_self, _from, _to, _referenceIndex_1(_self));
  }, ["self", "from", "to"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBpdGVtcyA9IHNlbGYuY29sbGVjdGlvbjsKCQlzZWxmLnN0YXJ0SW5kZXgudG9EbyhzZWxmLmVuZEluZGV4KSB7IDppbmRleCB8CgkJCWFGdW5jdGlvbihpdGVtc1tpbmRleF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _items = _collection_1(_self);
    return _toDo_3(
      _startIndex_1(_self),
      _endIndex_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aFunction_1(_at_2(_items, _index));
      }, ["index"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["includesIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBhID0gc2VsZi5yZWZlcmVuY2VJbmRleDsKCQlpbmRleCA+PSBhICYgewoJCQlpbmRleCA8PSAoYSArIHNlbGYuc2l6ZSAtIDEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _a = _referenceIndex_1(_self);
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_index, _a),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(
          _index,
          _hyphenMinus_2(_plusSign_2(_a, _size_1(_self)), 1n),
        );
      }, []),
    );
  }, ["self", "index"]),
], [
  ["indexOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5kZXhPZklmQWJzZW50KGFuT2JqZWN0KSB7CgkJCXNlbGYucmVmZXJlbmNlSW5kZXggLSAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _indexOfIfAbsent_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_referenceIndex_1(_self), 1n);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["indexOfIfAbsent"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLmluZGljZXMuZGV0ZWN0SWZOb25lIHsgOmkgfAoJCQlzZWxmLmF0KGkpID0gYW5PYmplY3QKCQl9IHsKCQkJYUZ1bmN0aW9uKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    ); /* Statements */
    return _detectIfNone_3(
      _indices_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _equalsSign_2(_at_2(_self, _i), _anObject);
      }, ["i"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
    );
  }, ["self", "anObject", "aFunction/0"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLnJlZmVyZW5jZUluZGV4OwoJCWkudG8oaSArIHNlbGYuc2l6ZSAtIDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _referenceIndex_1(_self);
    return _to_2(_i, _hyphenMinus_2(_plusSign_2(_i, _size_1(_self)), 1n));
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uIDo9IHNlbGYuY29sbGVjdGlvbi5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collectionMutateInPlace_2(_self, _copy_1(_collection_1(_self)));
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmLmluY2x1ZGVzSW5kZXgoaW5kZXgpLmlmIHsKCQkJc2VsZi5jb2xsZWN0aW9uW2luZGV4ICsgc2VsZi5zdGFydEluZGV4IC0gc2VsZi5yZWZlcmVuY2VJbmRleF0gOj0gdmFsdWUKCQl9IHsKCQkJc2VsZi5lcnJvcigncHV0ITogaW52YWxpZCBpbmRleCcsIFtpbmRleF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _collection_1(_self),
          _hyphenMinus_2(
            _plusSign_2(_index, _startIndex_1(_self)),
            _referenceIndex_1(_self),
          ),
          _value,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "put!: invalid index", [_index]);
      }, []),
    );
  }, ["self", "index", "value"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbmRJbmRleCAtIHNlbGYuc3RhcnRJbmRleCArIDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(_endIndex_1(_self), _startIndex_1(_self)),
      1n,
    );
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _nilList_1;
  }, ["unused"]),
]]);
_declareMethodList_3(["List"], "ListView", [[
  ["ListView"],
  ["self", "startIndex", "endIndex", "referenceIndex"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggOnJlZmVyZW5jZUluZGV4IHwKCQkoCgkJCXN0YXJ0SW5kZXggPj0gMSAmIHsKCQkJCWVuZEluZGV4ICsgMSA+PSBzdGFydEluZGV4ICYgewoJCQkJCXNlbGYuc2l6ZSA+PSBlbmRJbmRleAoJCQkJfQoJCQl9CgkJKS5pZiB7CgkJCXVuY2hlY2tlZExpc3RWaWV3KHNlbGYsIHN0YXJ0SW5kZXgsIGVuZEluZGV4LCByZWZlcmVuY2VJbmRleCkKCQl9IHsKCQkJc2VsZi5lcnJvcignTGlzdFZpZXc6IGludmFsaWQgaW5kaWNlcycpCgkJfQoJfQ==",
  sl.annotateFunction(
    function (_self, _startIndex, _endIndex, _referenceIndex) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSignEqualsSign_2(_startIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSignEqualsSign_2(
                _plusSign_2(_endIndex, 1n),
                _startIndex,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSignEqualsSign_2(_size_1(_self), _endIndex);
              }, []),
            );
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _uncheckedListView_4(
            _self,
            _startIndex,
            _endIndex,
            _referenceIndex,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "ListView: invalid indices");
        }, []),
      );
    },
    ["self", "startIndex", "endIndex", "referenceIndex"],
  ),
]]);
_declareMethodList_3(["List", "ListView"], "ListView", [[
  ["ListView"],
  ["self", "startIndex", "endIndex"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6ZW5kSW5kZXggfAoJCUxpc3RWaWV3KHNlbGYsIHN0YXJ0SW5kZXgsIGVuZEluZGV4LCAxKQoJfQ==",
  sl.annotateFunction(function (_self, _startIndex, _endIndex) {
    /* Statements */
    return _ListView_4(_self, _startIndex, _endIndex, 1n);
  }, ["self", "startIndex", "endIndex"]),
], [
  ["ListView"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdFZpZXcoc2VsZiwgMSwgc2VsZi5zaXplKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_3(_self, 1n, _size_1(_self));
  }, ["self"]),
], [
  ["zeroIndexedListView"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdFZpZXcoc2VsZiwgMSwgc2VsZi5zaXplLCAwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_4(_self, 1n, _size_1(_self), 0n);
  }, ["self"]),
]]);
