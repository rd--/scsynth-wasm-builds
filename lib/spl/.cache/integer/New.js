_declareTrait_2("@New", "New");
_declareMethodList_3(["@New"], "New", [[
  ["new"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGYvMSA9IHNlbGYuc3BlY2llczsKCQlmKGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _f_1 = _species_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_aNumber);
  }, ["self", "aNumber"]),
], [
  ["new"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXcoMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _new_2(_self, 0n);
  }, ["self"]),
], [
  ["newFrom"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBzaXplID0gYUNvbGxlY3Rpb24uc2l6ZTsKCQlsZXQgYW5zd2VyID0gc2VsZi5uZXcoc2l6ZSk7CgkJYW5zd2VyLmZpbGxGcm9tIShhQ29sbGVjdGlvbik7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _size = _size_1(_aCollection);
    let _answer = _new_2(_self, _size);
    _fillFromInPlace_2(_answer, _aCollection);
    return _answer;
  }, ["self", "aCollection"]),
], [
  ["newOfSize"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGFuc3dlciA9IHNlbGYubmV3KGFOdW1iZXIpOwoJCShhbnN3ZXIuc2l6ZSAhPSBhTnVtYmVyKS5pZlRydWUgewoJCQlhbnN3ZXIuZXh0ZW5kIShhTnVtYmVyLCBuaWwpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _answer = _new_2(_self, _aNumber);
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _extendInPlace_3(_answer, _aNumber, null);
      }, []),
    );
    return _answer;
  }, ["self", "aNumber"]),
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ3NwZWNpZXMnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "species");
  }, ["self"]),
]]);
