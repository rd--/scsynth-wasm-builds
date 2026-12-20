_declareTrait_2("@ImplicitFloat", "ImplicitFloat");
_declareMethodList_3(["@ImplicitFloat"], "ImplicitFloat", [[
  ["cubeRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY3ViZVJvb3QKCX0=",
  function (_self) {
    return _cubeRoot_1(_Float_1(_self));
  },
], [
  ["decimalStringToScale"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlGbG9hdChzZWxmKS5kZWNpbWFsU3RyaW5nVG9TY2FsZShhbkludGVnZXIpCgl9",
  function (_self, _anInteger) {
    return _decimalStringToScale_2(_Float_1(_self), _anInteger);
  },
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuZXhwCgl9",
  function (_self) {
    return _exp_1(_Float_1(_self));
  },
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJYU51bWJlci5pc051bWJlciAmIHsKCQkJRmxvYXQoc2VsZikuaXNDbG9zZUJ5KAoJCQkJRmxvYXQoYU51bWJlciksCgkJCQllcHNpbG9uCgkJCSkKCQl9Cgl9",
  function (_self, _aNumber, _epsilon) {
    return _ampersand_2(_isNumber_1(_aNumber), function () {
      return _isCloseBy_3(_Float_1(_self), _Float_1(_aNumber), _epsilon);
    });
  },
], [
  ["log"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJRmxvYXQoc2VsZikubG9nKAoJCQliYXNlCgkJKQoJfQ==",
  function (_self, _base) {
    return _log_2(_Float_1(_self), _base);
  },
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nCgl9",
  function (_self) {
    return _log_1(_Float_1(_self));
  },
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMTAKCX0=",
  function (_self) {
    return _log10_1(_Float_1(_self));
  },
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMgoJfQ==",
  function (_self) {
    return _log2_1(_Float_1(_self));
  },
], [
  ["nthRoot"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJRmxvYXQoc2VsZikubnRoUm9vdCgKCQkJRmxvYXQoYU51bWJlcikKCQkpCgl9",
  function (_self, _aNumber) {
    return _nthRoot_2(_Float_1(_self), _Float_1(_aNumber));
  },
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJRmxvYXQoc2VsZikucmVhbERpZ2l0cygKCQkJYmFzZSwKCQkJc2l6ZQoJCSkKCX0=",
  function (_self, _base, _size) {
    return _realDigits_3(_Float_1(_self), _base, _size);
  },
], [
  ["realExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJRmxvYXQoeCkuYWJzLmxvZygKCQkJRmxvYXQoYikKCQkpCgl9",
  function (_x, _b) {
    return _log_2(_abs_1(_Float_1(_x)), _Float_1(_b));
  },
], [
  ["squareRoot", "sqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc3FydAoJfQ==",
  function (_self) {
    return _sqrt_1(_Float_1(_self));
  },
]]);
