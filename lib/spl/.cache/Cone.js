_declareType_6(
  "Cone",
  false,
  "Cone",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["coordinates", "radius"],
  "List",
);
_declareMethodList_3(["Cone"], "Cone", [[
  ["baseArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlyLnNxdWFyZS5waQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    return _pi_1(_square_1(_r));
  }, ["self"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 3n;
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5hbnlPbmUuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_coordinates_1(_self)));
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJYS5ldWNsaWRlYW5EaXN0YW5jZShiKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _euclideanDistance_2(_a, _b);
  }, ["self"]),
], [
  ["lateralSurfaceArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgbCA9IHNlbGYuc2xhbnRIZWlnaHQ7CgkJci5waSAqIGwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    let _l = _slantHeight_1(_self);
    return _asterisk_2(_pi_1(_r), _l);
  }, ["self"]),
], [
  ["slantHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgaCA9IHNlbGYuaGVpZ2h0OwoJCShyLnNxdWFyZSArIGguc3F1YXJlKS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    let _h = _height_1(_self);
    return _sqrt_1(_plusSign_2(_square_1(_r), _square_1(_h)));
  }, ["self"]),
], [
  ["volume"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmJhc2VBcmVhOwoJCWxldCBoID0gc2VsZi5oZWlnaHQ7CgkJKGEgKiBoKSAvIDMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _baseArea_1(_self);
    let _h = _height_1(_self);
    return _solidus_2(_asterisk_2(_a, _h), 3n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Cone", [[
  ["Cone"],
  ["coordinates", "radius"],
  "eyA6Y29vcmRpbmF0ZXMgOnJhZGl1cyB8CgkJdW5jaGVja2VkQ29uZShjb29yZGluYXRlcywgcmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_coordinates, _radius) {
    /* Statements */
    return _uncheckedCone_2(_coordinates, _radius);
  }, ["coordinates", "radius"]),
]]);
