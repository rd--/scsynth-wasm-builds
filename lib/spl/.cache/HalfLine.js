_declareType_6("HalfLine", false, "HalfLine", ["@Object", "@Equal"], [
  "point",
  "vector",
], "List");
_declareMethodList_3(["HalfLine"], "HalfLine", [[
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb2ludC5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_point_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "HalfLine", [[
  ["HalfLine"],
  ["aPoint", "aVector"],
  "eyA6YVBvaW50IDphVmVjdG9yIHwKCQl1bmNoZWNrZWRIYWxmTGluZShhUG9pbnQsIGFWZWN0b3IpCgl9",
  sl.annotateFunction(function (_aPoint, _aVector) {
    /* Statements */
    return _uncheckedHalfLine_2(_aPoint, _aVector);
  }, ["aPoint", "aVector"]),
]]);
