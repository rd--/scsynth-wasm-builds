_declareTrait_2("@Copy", "Copy");
_declareMethodList_3(["@Copy"], "Copy", [[
  ["copy"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuc2hhbGxvd0NvcHk7CgkJYW5zd2VyLnBvc3RDb3B5OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _shallowCopy_1(_self);
    _postCopy_1(_answer);
    return _answer;
  },
], [
  ["deepCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltaXRpdmVPYmplY3REZWVwQ29weQoJfQ==",
  function (_self) {
    return _primitiveObjectDeepCopy_1(_self);
  },
], [["postCopy"], ["self"], "eyA6c2VsZiB8CgkJbmlsCgl9", function (_self) {
  return null;
}], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltaXRpdmVPYmplY3RTaGFsbG93Q29weQoJfQ==",
  function (_self) {
    return _primitiveObjectShallowCopy_1(_self);
  },
]]);
