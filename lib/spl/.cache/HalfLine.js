_declareType_6("HalfLine", false, "HalfLine", ["@Object", "@Equal"], [
  "point",
  "vector",
], "List");
_declareMethodList_3(["HalfLine"], "HalfLine", [[
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  function (_self) {
    return 1n;
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb2ludC5zaXplCgl9",
  function (_self) {
    return _size_1(_point_1(_self));
  },
]]);
_declareMethodList_3(["List"], "HalfLine", [[
  ["HalfLine"],
  ["aPoint", "aVector"],
  "eyA6YVBvaW50IDphVmVjdG9yIHwKCQl1bmNoZWNrZWRIYWxmTGluZShhUG9pbnQsIGFWZWN0b3IpCgl9",
  function (_aPoint, _aVector) {
    return _uncheckedHalfLine_2(_aPoint, _aVector);
  },
]]);
