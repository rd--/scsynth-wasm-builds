_declareMethodList_3(["List"], "FiniteWord", [[
  ["isLyndonWord"],
  ["self", "alphabet"],
  "eyA6c2VsZiA6YWxwaGFiZXQgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCWxldCBuID0gc2VsZi5zaXplOwoJCQlsZXQgaSA9IDE7CgkJCWxldCBqID0gMjsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQl7IGogPD0gbiB9LndoaWxlVHJ1ZSB7CgkJCQkJbGV0IGEgPSBhbHBoYWJldFtzZWxmW2ldXTsKCQkJCQlsZXQgYiA9IGFscGhhYmV0W3NlbGZbal1dOwoJCQkJCShhID0gYikuaWYgewoJCQkJCQlpIDo9IGkgKyAxOwoJCQkJCQlqIDo9IGogKyAxCgkJCQkJfSB7CgkJCQkJCWEucHJlY2VkZXMoYikuaWYgewoJCQkJCQkJaSA6PSAxOwoJCQkJCQkJaiA6PSBqICsgMQoJCQkJCQl9IHsKCQkJCQkJCWZhbHNlLnJldHVybgoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCWkgPSAxCgkJCX0KCQl9Cgl9",
  function (_self, _alphabet) {
    return _if_3(_isEmpty_1(_self), function () {
      return false;
    }, function () {
      let _n = _size_1(_self);
      let _i = 1n;
      let _j = 2n;
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _whileTrue_2(function () {
          return _lessThanSignEqualsSign_2(_j, _n);
        }, function () {
          let _a = _at_2(_alphabet, _at_2(_self, _i));
          let _b = _at_2(_alphabet, _at_2(_self, _j));
          return _if_3(_equalsSign_2(_a, _b), function () {
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_j, 1n);
          }, function () {
            return _if_3(_precedes_2(_a, _b), function () {
              _i = 1n;
              return _j = _plusSign_2(_j, 1n);
            }, function () {
              return _return_1(false);
            });
          });
        });
        return _equalsSign_2(_i, 1n);
      });
    });
  },
], [
  ["isLyndonWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxldHRlcnMgPSBzZWxmLm51Yi5zb3J0OwoJCWxldCBhbHBoYWJldCA9IGxldHRlcnMud2l0aEluZGV4Q29sbGVjdChBc3NvY2lhdGlvbi8yKS5NYXA7CgkJc2VsZi5pc0x5bmRvbldvcmQoYWxwaGFiZXQpCgl9",
  function (_self) {
    let _letters = _sort_1(_nub_1(_self));
    let _alphabet = _Map_1(_withIndexCollect_2(_letters, _Association_2));
    return _isLyndonWord_2(_self, _alphabet);
  },
], [
  ["lyndonWords"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5seW5kb25Xb3Jkc0RvKGFuSW50ZWdlcikgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _anInteger) {
    let _answer = [];
    _lyndonWordsDo_3(_self, _anInteger, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
]]);
