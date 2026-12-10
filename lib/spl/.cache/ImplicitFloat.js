_declareTrait_2("@ImplicitFloat", "ImplicitFloat");
_declareMethodList_3(["@ImplicitFloat"], "ImplicitFloat", [[
  ["cubeRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY3ViZVJvb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cubeRoot_1(_Float_1(_self));
  }, ["self"]),
], [
  ["decimalStringToScale"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlGbG9hdChzZWxmKS5kZWNpbWFsU3RyaW5nVG9TY2FsZShhbkludGVnZXIpCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _decimalStringToScale_2(_Float_1(_self), _anInteger);
  }, ["self", "anInteger"]),
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuZXhwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _exp_1(_Float_1(_self));
  }, ["self"]),
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJYU51bWJlci5pc051bWJlciAmIHsKCQkJRmxvYXQoc2VsZikuaXNDbG9zZUJ5KAoJCQkJRmxvYXQoYU51bWJlciksCgkJCQllcHNpbG9uCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _isCloseBy_3(_Float_1(_self), _Float_1(_aNumber), _epsilon);
      }, []),
    );
  }, ["self", "aNumber", "epsilon"]),
], [
  ["log"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJRmxvYXQoc2VsZikubG9nKAoJCQliYXNlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _log_2(_Float_1(_self), _base);
  }, ["self", "base"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log_1(_Float_1(_self));
  }, ["self"]),
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMTAKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log10_1(_Float_1(_self));
  }, ["self"]),
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log2_1(_Float_1(_self));
  }, ["self"]),
], [
  ["nthRoot"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJRmxvYXQoc2VsZikubnRoUm9vdCgKCQkJRmxvYXQoYU51bWJlcikKCQkpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _nthRoot_2(_Float_1(_self), _Float_1(_aNumber));
  }, ["self", "aNumber"]),
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJRmxvYXQoc2VsZikucmVhbERpZ2l0cygKCQkJYmFzZSwKCQkJc2l6ZQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _realDigits_3(_Float_1(_self), _base, _size);
  }, ["self", "base", "size"]),
], [
  ["realExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJRmxvYXQoeCkuYWJzLmxvZygKCQkJRmxvYXQoYikKCQkpCgl9",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _log_2(_abs_1(_Float_1(_x)), _Float_1(_b));
  }, ["x", "b"]),
], [
  ["squareRoot", "sqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_Float_1(_self));
  }, ["self"]),
]]);
