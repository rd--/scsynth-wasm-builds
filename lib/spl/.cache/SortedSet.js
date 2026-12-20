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
  function (_self) {
    return _List_1(_sortedList_1(_self));
  },
], [
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBzb3J0ZWRMaXN0ID0gc2VsZi5zb3J0ZWRMaXN0OwoJCXNvcnRlZExpc3QuaW5jbHVkZXMoYW5PYmplY3QpLmlmIHsKCQkJc2VsZi5lcnJvcignYWRkOiBpdGVtIGFscmVhZHkgcHJlc2VudCcsIFthbk9iamVjdF0pCgkJfSB7CgkJCXNvcnRlZExpc3QuYWRkIShhbk9iamVjdCkKCQl9Cgl9",
  function (_self, _anObject) {
    let _sortedList = _sortedList_1(_self);
    return _if_3(_includes_2(_sortedList, _anObject), function () {
      return _error_3(_self, "add: item already present", [_anObject]);
    }, function () {
      return _addInPlace_2(_sortedList, _anObject);
    });
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVNvcnRlZFNldCgKCQkJc2VsZi5zb3J0ZWRMaXN0LmNvbGxlY3QoYUZ1bmN0aW9uLzEpCgkJKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _SortedSet_1(_collect_2(_sortedList_1(_self), _aFunction_1));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc29ydGVkTGlzdC5kbyhhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_sortedList_1(_self), _aFunction_1);
  },
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuc29ydGVkTGlzdC5hZGRJZk5vdFByZXNlbnQhKGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _addIfNotPresentInPlace_2(_sortedList_1(_self), _anObject);
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuc29ydGVkTGlzdC5pbmNsdWRlcyhhbk9iamVjdCkKCX0=",
  function (_self, _anObject) {
    return _includes_2(_sortedList_1(_self), _anObject);
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0IDo9IHNlbGYuc29ydGVkTGlzdC5jb3B5Cgl9",
  function (_self) {
    return _sortedListMutateInPlace_2(_self, _copy_1(_sortedList_1(_self)));
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0LnJlbW92ZUFsbCEKCX0=",
  function (_self) {
    return _removeAllInPlace_1(_sortedList_1(_self));
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLnNvcnRlZExpc3QucmVtb3ZlSWZBYnNlbnQhKGFuT2JqZWN0LCBhRnVuY3Rpb24vMCkKCX0=",
  function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    );

    return _removeIfAbsentInPlace_3(
      _sortedList_1(_self),
      _anObject,
      _aFunction_0,
    );
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0ZWRMaXN0LnNpemUKCX0=",
  function (_self) {
    return _size_1(_sortedList_1(_self));
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlTb3J0ZWRTZXQvMC5lbXB0eVNwZWNpZXMKCX0=",
  function (_unused) {
    return _emptySpecies_1(_SortedSet_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1NvcnRlZFNldChbJV0pJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYKCQkJCS5zb3J0ZWRMaXN0CgkJCQkuY29sbGVjdGlvbgoJCQkJLmNvbGxlY3Qoc3RvcmVTdHJpbmcvMSkKCQkJCS5jb21tYVNlcGFyYXRlZAoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("SortedSet([%])", [
      _commaSeparated_1(
        _collect_2(_collection_1(_sortedList_1(_self)), _storeString_1),
      ),
    ]);
  },
]]);
_declareMethodList_3(["Void"], "SortedSet", [[
  ["SortedSet"],
  [],
  "ewoJCXVuY2hlY2tlZFNvcnRlZFNldCgKCQkJU29ydGVkTGlzdChbXSwgcHJlY2VkZXMvMikKCQkpCgl9",
  function () {
    return _uncheckedSortedSet_1(_SortedList_2([], _precedes_2));
  },
]]);
_declareMethodList_3(["@Collection"], "SortedSet", [[
  ["SortedSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFNvcnRlZFNldCgpOwoJCWFuc3dlci5pbmNsdWRlQWxsIShzZWxmKTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _SortedSet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  },
]]);
_declareMethodList_3(["List"], "SortedSet", [[
  ["union"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmlvbkludG8oCgkJCVNvcnRlZFNldCgpCgkJKS5MaXN0Cgl9",
  function (_self) {
    return _List_1(_unionInto_2(_self, _SortedSet_0()));
  },
], [
  ["union"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCVtzZWxmLCBhQ29sbGVjdGlvbl0udW5pb24KCX0=",
  function (_self, _aCollection) {
    return _union_1([_self, _aCollection]);
  },
], [
  ["unionInto"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFDb2xsZWN0aW9uLmluY2x1ZGVBbGwhKGVhY2gpCgkJfTsKCQlhQ29sbGVjdGlvbgoJfQ==",
  function (_self, _aCollection) {
    _do_2(_self, function (_each) {
      return _includeAllInPlace_2(_aCollection, _each);
    });
    return _aCollection;
  },
]]);
_declareMethodList_3(["Function"], "SortedSet", [[
  ["comparatorToSet"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlbCgkJCXsgY29tcGFyYXRvci8yID09ID0gfSAtPiB7IFNvcnRlZFNldCgpIH0sCgkJCXsgY29tcGFyYXRvci8yID09ID09IH0gLT4geyBJZGVudGl0eVNldCgpIH0sCgkJCXsgdHJ1ZSB9IC0+IHsKCQkJCWNvbXBhcmF0b3IvMi5lcnJvcignY29tcGFyYXRvclRvU2V0JykKCQkJfQoJCV0ud2hpY2gKCX0=",
  function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    );

    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
      }, function () {
        return _SortedSet_0();
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _equalsSignEqualsSign_2(_comparator_2, _equalsSignEqualsSign_2);
      }, function () {
        return _IdentitySet_0();
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return true;
      }, function () {
        return _error_2(_comparator_2, "comparatorToSet");
      }),
    ]);
  },
], [
  ["comparatorToSetOrList"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlbCgkJCXsgY29tcGFyYXRvci8yID09ID0gfSAtPiB7IFtdIH0sCgkJCXsgY29tcGFyYXRvci8yID09ID09IH0gLT4geyBJZGVudGl0eVNldCgpIH0sCgkJCXsgdHJ1ZSB9IC0+IHsKCQkJCWNvbXBhcmF0b3IvMi5lcnJvcignY29tcGFyYXRvclRvU2V0T3JMaXN0JykKCQkJfQoJCV0ud2hpY2gKCX0=",
  function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    );

    return _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
      }, function () {
        return [];
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _equalsSignEqualsSign_2(_comparator_2, _equalsSignEqualsSign_2);
      }, function () {
        return _IdentitySet_0();
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return true;
      }, function () {
        return _error_2(_comparator_2, "comparatorToSetOrList");
      }),
    ]);
  },
]]);
