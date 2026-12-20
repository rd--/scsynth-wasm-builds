_declareTrait_2("@New", "New");
_declareMethodList_3(["@New"], "New", [[
  ["new"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGYvMSA9IHNlbGYuc3BlY2llczsKCQlmKGFOdW1iZXIpCgl9",
  function (_self, _aNumber) {
    let _f_1 = _species_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_aNumber);
  },
], [
  ["new"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXcoMCkKCX0=",
  function (_self) {
    return _new_2(_self, 0n);
  },
], [
  ["newFrom"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBzaXplID0gYUNvbGxlY3Rpb24uc2l6ZTsKCQlsZXQgYW5zd2VyID0gc2VsZi5uZXcoc2l6ZSk7CgkJYW5zd2VyLmZpbGxGcm9tIShhQ29sbGVjdGlvbik7CgkJYW5zd2VyCgl9",
  function (_self, _aCollection) {
    let _size = _size_1(_aCollection);
    let _answer = _new_2(_self, _size);
    _fillFromInPlace_2(_answer, _aCollection);
    return _answer;
  },
], [
  ["newOfSize"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3KGFOdW1iZXIpOwoJCShhbnN3ZXIuc2l6ZSAhPSBhTnVtYmVyKS5pZlRydWUgewoJCQlhbnN3ZXIuZXh0ZW5kIShhTnVtYmVyLCBuaWwpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aNumber) {
    let _answer = _new_2(_self, _aNumber);
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _aNumber),
      function () {
        return _extendInPlace_3(_answer, _aNumber, null);
      },
    );
    return _answer;
  },
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3NwZWNpZXMnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "species");
  },
]]);
