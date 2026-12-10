_declareType_6("HalfPlane", false, "HalfPlane", ["@Object", "@Equal"], [
  "p",
  "v",
  "w",
], "List");
_declareMethodList_3(["HalfPlane"], "HalfPlane", []);
_declareMethodList_3(["List"], "HalfPlane", [[
  ["HalfPlane"],
  ["p", "v", "w"],
  "eyA6cCA6diA6dyB8CgkJdW5jaGVja2VkSGFsZlBsYW5lKHAsIHYsIHcpCgl9",
  sl.annotateFunction(function (_p, _v, _w) {
    /* Statements */
    return _uncheckedHalfPlane_3(_p, _v, _w);
  }, ["p", "v", "w"]),
], [
  ["dihedralAngle"],
  ["p", "v"],
  "eyA6cCA6diB8CgkJbGV0IFtwMSwgcDJdID0gcDsKCQlsZXQgW3YxLCB2Ml0gPSB2OwoJCWxldCB2MCA9IHAyIC0gcDE7CgkJbGV0IGMxID0gdjAuY3Jvc3ModjEpOwoJCWxldCBjMiA9IHYwLmNyb3NzKHYyKTsKCQkoYzEuZG90KGMyKSAvIChjMS5ub3JtICogYzIubm9ybSkpLmFyY0NvcwoJCS8qICh2Mi5ub3JtICogdjEpLmRvdChjMikuYXJjVGFuKGMxLmRvdChjMikpICovCgl9",
  sl.annotateFunction(function (_p, _v) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_p, 2n);
    let _p1 = _at_2(__SplVar1, 1n);
    let _p2 = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(_v, 2n);
    let _v1 = _at_2(__SplVar2, 1n);
    let _v2 = _at_2(__SplVar2, 2n);
    let _v0 = _hyphenMinus_2(_p2, _p1);
    let _c1 = _cross_2(_v0, _v1);
    let _c2 = _cross_2(_v0, _v2);
    return _arcCos_1(
      _solidus_2(_dot_2(_c1, _c2), _asterisk_2(_norm_1(_c1), _norm_1(_c2))),
    );
  }, ["p", "v"]),
]]);
