_declareMethodList_3(["@Sequence"], "PatienceSort", [[
  ["mergeSortedListsInPlace"],
  ["self", "select/1", "insert/2"],
  "eyA6c2VsZiA6c2VsZWN0LzEgOmluc2VydC8yIHwKCQlsZXQgYW5zd2VyID0gW107CgkJewoJCQlzZWxmLmlzRW1wdHkKCQl9LndoaWxlRmFsc2UgewoJCQlsZXQgeCA9IHNlbGYuY29sbGVjdChmaXJzdC8xKTsKCQkJbGV0IGkgPSB4LmluZGV4T2YoeC5zZWxlY3QpOwoJCQlhbnN3ZXIuaW5zZXJ0KHNlbGZbaV0ucmVtb3ZlRmlyc3QhKTsKCQkJc2VsZltpXS5pc0VtcHR5LmlmVHJ1ZSB7CgkJCQlzZWxmLnJlbW92ZUF0IShpKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _select_1, _insert_2) {
    sl.splArityCheck(
      _select_1,
      1,
      "Function definition: _self, _select_1, _insert_2",
    );
    sl.splArityCheck(
      _insert_2,
      2,
      "Function definition: _self, _select_1, _insert_2",
    ); /* Statements */
    let _answer = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _collect_2(_self, _first_1);
        let _i = _indexOf_2(_x, _select_1(_x));
        _insert_2(_answer, _removeFirstInPlace_1(_at_2(_self, _i)));
        return _ifTrue_2(
          _isEmpty_1(_at_2(_self, _i)),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeAtInPlace_2(_self, _i);
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["self", "select/1", "insert/2"]),
], [
  ["patienceSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRpZW5jZVNvcnRQaWxlcy5tZXJnZVNvcnRlZExpc3RzIShtYXgvMSwgYWRkRmlyc3QhLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mergeSortedListsInPlace_3(
      _patienceSortPiles_1(_self),
      _max_1,
      _addFirstInPlace_2,
    );
  }, ["self"]),
], [
  ["patienceSortPiles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBpbGVzID0gW107CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6Y2FyZCB8CgkJCWxldCBpbmRleCA9IHBpbGVzLmRldGVjdEluZGV4IHsgOmVhY2ggfAoJCQkJZWFjaC5sYXN0ID49IGNhcmQKCQkJfTsKCQkJaW5kZXguaWZOaWwgewoJCQkJcGlsZXMuYWRkTGFzdCEoW2NhcmRdKQoJCQl9IHsKCQkJCXBpbGVzW2luZGV4XS5hZGRMYXN0IShjYXJkKQoJCQl9CgkJfTsKCQlwaWxlcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _piles = [];
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_card) {
        /* Statements */
        let _index = _detectIndex_2(
          _piles,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_last_1(_each), _card);
          }, ["each"]),
        );
        return _ifNil_3(
          _index,
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_piles, [_card]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_at_2(_piles, _index), _card);
          }, []),
        );
      }, ["card"]),
    );
    return _piles;
  }, ["self"]),
]]);
