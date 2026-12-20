_declareType_6(
  "UnsortedSet",
  false,
  "UnsortedSet",
  [
    "@Object",
    "@New",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Unordered",
    "@Set",
  ],
  ["collection", "comparator"],
  "List",
);
_declareMethodList_3(["UnsortedSet"], "UnsortedSet", [[
  ["List", "unsortedSetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_collection_1(_self));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29sbGVjdGlvbi5kbyhhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_collection_1(_self), _aFunction_1);
  },
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29sbGVjdGlvbgoJCS5hZGRJZk5vdFByZXNlbnRCeSEoCgkJCWFuT2JqZWN0LAoJCQlzZWxmLmNvbXBhcmF0b3IKCQkpCgl9",
  function (_self, _anObject) {
    return _addIfNotPresentByInPlace_3(
      _collection_1(_self),
      _anObject,
      _comparator_1(_self),
    );
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29sbGVjdGlvbi5pbmNsdWRlc0J5KGFuT2JqZWN0LCBzZWxmLmNvbXBhcmF0b3IpCgl9",
  function (_self, _anObject) {
    return _includesBy_3(_collection_1(_self), _anObject, _comparator_1(_self));
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLnJlbW92ZUFsbCEKCX0=",
  function (_self) {
    return _removeAllInPlace_1(_collection_1(_self));
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQlsZXQgZi8yID0gc2VsZi5jb21wYXJhdG9yOwoJCXNlbGYuY29sbGVjdGlvbi5kZXRlY3RJbmRleElmRm91bmRJZk5vbmUgeyA6aXRlbSB8CgkJCWYoaXRlbSwgYW5PYmplY3QpCgkJfSB7IDppbmRleCB8CgkJCXNlbGYuY29sbGVjdGlvbi5yZW1vdmVBdCEoaW5kZXgpCgkJfSB7CgkJCWFGdW5jdGlvbigpCgkJfQoJfQ==",
  function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    );

    let _f_2 = _comparator_1(_self);
    sl.splArityCheck(
      _f_2,
      2,
      "Initializer: _f_2",
    );
    return _detectIndexIfFoundIfNone_4(_collection_1(_self), function (_item) {
      return _f_2(_item, _anObject);
    }, function (_index) {
      return _removeAtInPlace_2(_collection_1(_self), _index);
    }, function () {
      return _aFunction_0();
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLnNpemUKCX0=",
  function (_self) {
    return _size_1(_collection_1(_self));
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlVbnNvcnRlZFNldC8wLmVtcHR5U3BlY2llcwoJfQ==",
  function (_unused) {
    return _emptySpecies_1(_UnsortedSet_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzT21pdHRpbmcoWydjb21wYXJhdG9yJ10pCgl9",
  function (_self) {
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["comparator"]);
  },
]]);
_declareMethodList_3(["@Collection"], "UnsortedSet", [[
  ["UnsortedSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFVuc29ydGVkU2V0KCk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYpOwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _UnsortedSet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  },
]]);
_declareMethodList_3(["Void"], "UnsortedSet", [[
  ["UnsortedSet"],
  [],
  "ewoJCXVuY2hlY2tlZFVuc29ydGVkU2V0KFtdLCA9KQoJfQ==",
  function () {
    return _uncheckedUnsortedSet_2([], _equalsSign_2);
  },
]]);
_declareMethodList_3(["List"], "UnsortedSet", [[
  ["union"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmlvbkJ5KD0pCgl9",
  function (_self) {
    return _unionBy_2(_self, _equalsSign_2);
  },
], [
  ["union"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCVtzZWxmLCBhQ29sbGVjdGlvbl0udW5pb25CeSg9KQoJfQ==",
  function (_self, _aCollection) {
    return _unionBy_2([_self, _aCollection], _equalsSign_2);
  },
], [
  ["unionBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBzZXQgPSBVbnNvcnRlZFNldCgpOwoJCXNldC5jb21wYXJhdG9yIDo9IGFGdW5jdGlvbi8yOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCXNldC5pbmNsdWRlQWxsIShlYWNoKQoJCX07CgkJc2V0Lkxpc3QKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _set = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_set, _aFunction_2);
    _do_2(_self, function (_each) {
      return _includeAllInPlace_2(_set, _each);
    });
    return _List_1(_set);
  },
], [
  ["unionBy"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlbc2VsZiwgYUNvbGxlY3Rpb25dLnVuaW9uQnkoYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    );

    return _unionBy_2([_self, _aCollection], _aFunction_2);
  },
]]);
