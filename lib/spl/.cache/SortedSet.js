/*  Requires: List SortedList  */

_declareType_6(
  "SortedSet",
  false,
  "SortedSet",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Set",
  ],
  ["sortedList"],
  "SortedList",
);
_declareMethodList_3(["SortedSet"], "SortedSet", [[
  ["List", "sortedSetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0Lkxpc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_sortedList_1(_self));
  }, ["self"]),
], [
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBzb3J0ZWRMaXN0ID0gc2VsZi5zb3J0ZWRMaXN0OwoJCXNvcnRlZExpc3QuaW5jbHVkZXMoYW5PYmplY3QpLmlmIHsKCQkJc2VsZi5lcnJvcignYWRkOiBpdGVtIGFscmVhZHkgcHJlc2VudCcsIFthbk9iamVjdF0pCgkJfSB7CgkJCXNvcnRlZExpc3QuYWRkIShhbk9iamVjdCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _sortedList = _sortedList_1(_self);
    return _if_3(
      _includes_2(_sortedList, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "add: item already present", [_anObject]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_sortedList, _anObject);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVNvcnRlZFNldCgKCQkJc2VsZi5zb3J0ZWRMaXN0LmNvbGxlY3QoYUZ1bmN0aW9uLzEpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _SortedSet_1(_collect_2(_sortedList_1(_self), _aFunction_1));
  }, ["self", "aFunction/1"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc29ydGVkTGlzdC5kbyhhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_sortedList_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuc29ydGVkTGlzdC5hZGRJZk5vdFByZXNlbnQhKGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addIfNotPresentInPlace_2(_sortedList_1(_self), _anObject);
  }, ["self", "anObject"]),
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuc29ydGVkTGlzdC5pbmNsdWRlcyhhbk9iamVjdCkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includes_2(_sortedList_1(_self), _anObject);
  }, ["self", "anObject"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0IDo9IHNlbGYuc29ydGVkTGlzdC5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedListMutateInPlace_2(_self, _copy_1(_sortedList_1(_self)));
  }, ["self"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0LnJlbW92ZUFsbCEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_sortedList_1(_self));
  }, ["self"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLnNvcnRlZExpc3QucmVtb3ZlSWZBYnNlbnQhKGFuT2JqZWN0LCBhRnVuY3Rpb24vMCkKCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    ); /* Statements */
    return _removeIfAbsentInPlace_3(
      _sortedList_1(_self),
      _anObject,
      _aFunction_0,
    );
  }, ["self", "anObject", "aFunction/0"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_sortedList_1(_self));
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlTb3J0ZWRTZXQvMC5lbXB0eVNwZWNpZXMKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_SortedSet_0);
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1NvcnRlZFNldChbJV0pJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYKCQkJCS5zb3J0ZWRMaXN0CgkJCQkuY29sbGVjdGlvbgoJCQkJLmNvbGxlY3Qoc3RvcmVTdHJpbmcvMSkKCQkJCS5jb21tYVNlcGFyYXRlZAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("SortedSet([%])", [
      _commaSeparated_1(
        _collect_2(_collection_1(_sortedList_1(_self)), _storeString_1),
      ),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "SortedSet", [[
  ["SortedSet"],
  [],
  "ewoJCXVuY2hlY2tlZFNvcnRlZFNldCgKCQkJU29ydGVkTGlzdChbXSwgcHJlY2VkZXMvMikKCQkpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedSortedSet_1(_SortedList_2([], _precedes_2));
  }, []),
]]);
_declareMethodList_3(["@Collection"], "SortedSet", [[
  ["SortedSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFNvcnRlZFNldCgpOwoJCWFuc3dlci5pbmNsdWRlQWxsIShzZWxmKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _SortedSet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "SortedSet", [[
  ["union"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmlvbkludG8oCgkJCVNvcnRlZFNldCgpCgkJKS5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_unionInto_2(_self, _SortedSet_0()));
  }, ["self"]),
], [
  ["union"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCVtzZWxmLCBhQ29sbGVjdGlvbl0udW5pb24KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _union_1([_self, _aCollection]);
  }, ["self", "aCollection"]),
], [
  ["unionInto"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFDb2xsZWN0aW9uLmluY2x1ZGVBbGwhKGVhY2gpCgkJfTsKCQlhQ29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(_aCollection, _each);
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
]]);
_declareMethodList_3(["Function"], "SortedSet", [[
  ["comparatorToSet"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlbCgkJCXsgY29tcGFyYXRvci8yID09ID0gfSAtPiB7IFNvcnRlZFNldCgpIH0sCgkJCXsgY29tcGFyYXRvci8yID09ID09IH0gLT4geyBJZGVudGl0eVNldCgpIH0sCgkJCXsgdHJ1ZSB9IC0+IHsKCQkJCWNvbXBhcmF0b3IvMi5lcnJvcignY29tcGFyYXRvclRvU2V0JykKCQkJfQoJCV0ud2hpY2gKCX0=",
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _SortedSet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _IdentitySet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToSet");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
], [
  ["comparatorToSetOrList"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlbCgkJCXsgY29tcGFyYXRvci8yID09ID0gfSAtPiB7IFtdIH0sCgkJCXsgY29tcGFyYXRvci8yID09ID09IH0gLT4geyBJZGVudGl0eVNldCgpIH0sCgkJCXsgdHJ1ZSB9IC0+IHsKCQkJCWNvbXBhcmF0b3IvMi5lcnJvcignY29tcGFyYXRvclRvU2V0T3JMaXN0JykKCQkJfQoJCV0ud2hpY2gKCX0=",
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _IdentitySet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToSetOrList");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
]]);
