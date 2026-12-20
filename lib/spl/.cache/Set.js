_declareTrait_2("@Set", "Set");
_declareMethodList_3(["@Set"], "Set", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXQ+PmFkZCE6IGluY2x1ZGVzIGl0ZW0nLCBbYW5PYmplY3RdKQoJCX07CgkJc2VsZi5pbmNsdWRlIShhbk9iamVjdCkKCX0=",
  function (_self, _anObject) {
    _ifTrue_2(_includes_2(_self, _anObject), function () {
      return _error_3(_self, "@Set>>add!: includes item", [_anObject]);
    });
    return _includeInPlace_2(_self, _anObject);
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuaW5jbHVkZSEoYUZ1bmN0aW9uKGVhY2gpKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = _new_1(_self);
    _do_2(_self, function (_each) {
      return _includeInPlace_2(_answer, _aFunction_1(_each));
    });
    return _answer;
  },
], [
  ["isDuplicateFree"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1NldCAmIHsKCQkJc2VsZi5zaXplID0gYW5PYmplY3Quc2l6ZSAmIHsKCQkJCXNlbGYuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCQlhbk9iamVjdC5pbmNsdWRlc0J5KGVhY2gsIGFGdW5jdGlvbi8yKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isSet_1(_anObject), function () {
      return _ampersand_2(
        _equalsSign_2(_size_1(_self), _size_1(_anObject)),
        function () {
          return _allSatisfy_2(_self, function (_each) {
            return _includesBy_3(_anObject, _each, _aFunction_2);
          });
        },
      );
    });
  },
], [["isSet"], ["unused"], "eyA6dW51c2VkIHwKCQl0cnVlCgl9", function (_unused) {
  return true;
}], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmJvb2xlCgl9",
  function (_self, _anObject) {
    return _boole_1(_includes_2(_self, _anObject));
  },
], [
  ["removeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYucmVtb3ZlSWZBYnNlbnQhKGFuT2JqZWN0KSB7CgkJCXNlbGYuZXJyb3IoJ0BTZXQ+PnJlbW92ZSE6IGl0ZW0gZG9lcyBub3QgZXhpc3QnKQoJCX0KCX0=",
  function (_self, _anObject) {
    return _removeIfAbsentInPlace_3(_self, _anObject, function () {
      return _error_2(_self, "@Set>>remove!: item does not exist");
    });
  },
], [
  ["uncheckedIncludeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZSEoYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _includeInPlace_2(_self, _anObject);
  },
], [
  ["withoutInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYucmVtb3ZlSWZBYnNlbnQhKGFuT2JqZWN0KSB7IH07CgkJc2VsZgoJfQ==",
  function (_self, _anObject) {
    _removeIfAbsentInPlace_3(_self, _anObject, function () {
    });
    return _self;
  },
]]);
_declareMethodList_3(["@Dictionary"], "Set", [[
  ["Set", "dictionaryToSet"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlTZXQoc2VsZi52YWx1ZXMsIGNvbXBhcmF0b3IvMikKCX0=",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _Set_2(_values_1(_self), _comparator_2);
  },
]]);
_declareMethodList_3(["@Collection"], "Set", [[
  ["Set", "collectionToSet"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgYW5zd2VyID0gY29tcGFyYXRvclRvU2V0KGNvbXBhcmF0b3IvMik7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYpOwoJCWFuc3dlcgoJfQ==",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    let _answer = _comparatorToSet_1(_comparator_2);
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  },
], [
  ["Set"],
  ["self"],
  "eyA6c2VsZiB8CgkJU2V0KHNlbGYsID0pCgl9",
  function (_self) {
    return _Set_2(_self, _equalsSign_2);
  },
], [
  ["inferredSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlzSW1tZWRpYXRlLzEpLmlmIHsKCQkJU2V0KHNlbGYsID09KQoJCX0gewoJCQlTZXQoc2VsZiwgPSkKCQl9Cgl9",
  function (_self) {
    return _if_3(_allTrue_2(_self, _isImmediate_1), function () {
      return _Set_2(_self, _equalsSignEqualsSign_2);
    }, function () {
      return _Set_2(_self, _equalsSign_2);
    });
  },
]]);
_declareMethodList_3(["List"], "Set", [[
  ["setIntersection"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDp4IHwKCQkJU2V0KHgsIGFGdW5jdGlvbi8yKQoJCX0ucmVkdWNlKGludGVyc2VjdGlvbi8yKQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _reduce_2(
      _collect_2(_self, function (_x) {
        return _Set_2(_x, _aFunction_2);
      }),
      _intersection_2,
    );
  },
]]);
