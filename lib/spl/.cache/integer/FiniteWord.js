_declareMethodList_3(["List"], "FiniteWord", [[
  ["isLyndonWord"],
  ["self", "alphabet"],
  "eyA6c2VsZiA6YWxwaGFiZXQgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCWxldCBuID0gc2VsZi5zaXplOwoJCQlsZXQgaSA9IDE7CgkJCWxldCBqID0gMjsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQl7IGogPD0gbiB9LndoaWxlVHJ1ZSB7CgkJCQkJbGV0IGEgPSBhbHBoYWJldFtzZWxmW2ldXTsKCQkJCQlsZXQgYiA9IGFscGhhYmV0W3NlbGZbal1dOwoJCQkJCShhID0gYikuaWYgewoJCQkJCQlpIDo9IGkgKyAxOwoJCQkJCQlqIDo9IGogKyAxCgkJCQkJfSB7CgkJCQkJCWEucHJlY2VkZXMoYikuaWYgewoJCQkJCQkJaSA6PSAxOwoJCQkJCQkJaiA6PSBqICsgMQoJCQkJCQl9IHsKCQkJCQkJCWZhbHNlLnJldHVybgoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCWkgPSAxCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _alphabet) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_self);
        let _i = 1n;
        let _j = 2n;
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          _whileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_j, _n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _a = _at_2(_alphabet, _at_2(_self, _i));
              let _b = _at_2(_alphabet, _at_2(_self, _j));
              return _if_3(
                _equalsSign_2(_a, _b),
                sl.annotateFunction(function () {
                  /* Statements */
                  _i = _plusSign_2(_i, 1n);
                  return _j = _plusSign_2(_j, 1n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _precedes_2(_a, _b),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _i = 1n;
                      return _j = _plusSign_2(_j, 1n);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _return_1(false);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
          return _equalsSign_2(_i, 1n);
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "alphabet"]),
], [
  ["isLyndonWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxldHRlcnMgPSBzZWxmLm51Yi5zb3J0OwoJCWxldCBhbHBoYWJldCA9IGxldHRlcnMud2l0aEluZGV4Q29sbGVjdChBc3NvY2lhdGlvbi8yKS5NYXA7CgkJc2VsZi5pc0x5bmRvbldvcmQoYWxwaGFiZXQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _letters = _sort_1(_nub_1(_self));
    let _alphabet = _Map_1(_withIndexCollect_2(_letters, _Association_2));
    return _isLyndonWord_2(_self, _alphabet);
  }, ["self"]),
], [
  ["lyndonWords"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5seW5kb25Xb3Jkc0RvKGFuSW50ZWdlcikgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = [];
    _lyndonWordsDo_3(
      _self,
      _anInteger,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "anInteger"]),
]]);
