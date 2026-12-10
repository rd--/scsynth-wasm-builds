_declareType_6("Disk", false, "Disk", ["@Object", "@Equal", "@Geometry"], [
  "center",
  "radius",
], "List");
_declareMethodList_3(["Disk"], "Disk", [[
  ["Circle", "diskToCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLnJhZGl1cykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _radius_1(_self));
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYpLmJvdW5kaW5nQm94Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_Circle_1(_self));
  }, ["self"]),
], [
  ["dimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["embeddingDimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["randomPoint"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgciA9IHNlbGYucmFkaXVzOwoJCWxldCB1ID0gVW5pdERpc2soKTsKCQl7CgkJCXUucmFuZG9tUG9pbnQocm5nKSAqIHIgKyBjCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitDisk_0();
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _rng), _r), _c);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJQ2lyY2xlKHNlbGYpLkFubm90YXRlZEdlb21ldHJ5KAoJCQkoCgkJCQlmaWxsQ29sb3VyOiBSZ2JDb2xvdXIoWzAgMCAwXSwgMSkKCQkJKQoJCSkuc3ZnRnJhZ21lbnQob3B0aW9ucykKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(
      _AnnotatedGeometry_2(
        _Circle_1(_self),
        _Record_1([["fillColour", _RgbColour_2([0n, 0n, 0n], 1n)]]),
      ),
      _options,
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "Disk", [[
  ["Disk"],
  ["center", "radius"],
  "eyA6Y2VudGVyIDpyYWRpdXMgfAoJCShjZW50ZXIucmFuayA+IDEpLmlmIHsKCQkJY2VudGVyLndpdGhDb2xsZWN0KHJhZGl1cy5uZXN0LCBEaXNrLzIpCgkJfSB7CgkJCXVuY2hlY2tlZERpc2soY2VudGVyLCByYWRpdXMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_center), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_center, _nest_1(_radius), _Disk_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDisk_2(_center, _radius);
      }, []),
    );
  }, ["center", "radius"]),
]]);
_declareType_6("UnitDisk", false, "Disk", ["@Object"], [], null);
_declareMethodList_3(["UnitDisk"], "Disk", [[
  ["randomPoint"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHgxID0gbmlsOwoJCWxldCB4MiA9IG5pbDsKCQl7CgkJCXgxIDo9IHIubmV4dFJhbmRvbUZsb2F0ICogMiAtIDE7CgkJCXgyIDo9IHIubmV4dFJhbmRvbUZsb2F0ICogMiAtIDEKCQl9LmRvV2hpbGVUcnVlIHsKCQkJKHgxICogeDEpICsgKHgyICogeDIpID4gMQoJCX07CgkJW3gxIHgyXQoJfQ==",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _x1 = null;
    let _x2 = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        return _x2 = _hyphenMinus_2(
          _asterisk_2(_nextRandomFloat_1(_r), 2n),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(
          _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2)),
          1n,
        );
      }, []),
    );
    return [_x1, _x2];
  }, ["self", "r"]),
]]);
_declareMethodList_3(["Void"], "Disk", [[
  ["UnitDisk"],
  [],
  "ewoJCW5ld1VuaXREaXNrKCkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _newUnitDisk_0();
  }, []),
]]);
