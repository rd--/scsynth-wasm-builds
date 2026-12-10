_declareType_6(
  "HiddenMarkovProcess",
  false,
  "HiddenMarkovProcess",
  ["@Object"],
  ["p0", "m", "e"],
  "List",
);
_declareMethodList_3(["HiddenMarkovProcess"], "HiddenMarkovProcess", [[
  ["Stream"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHAwID0gQWxpYXNNZXRob2Qoc2VsZi5wMCk7CgkJbGV0IG0gPSBzZWxmLm0uY29sbGVjdChBbGlhc01ldGhvZC8xKTsKCQlsZXQgZSA9IHNlbGYuZS5jb2xsZWN0KEFsaWFzTWV0aG9kLzEpOwoJCWxldCB4ID0gcDAubmV4dFJhbmRvbShyKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBhbnN3ZXIgPSBlW3hdLm5leHRSYW5kb20ocik7CgkJCXggOj0gbVt4XS5uZXh0UmFuZG9tKHIpOwoJCQlhbnN3ZXIKCQl9IHsKCQkJeCA6PSBwMC5uZXh0UmFuZG9tKHIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _p0 = _AliasMethod_1(_p0_1(_self));
    let _m = _collect_2(_m_1(_self), _AliasMethod_1);
    let _e = _collect_2(_e_1(_self), _AliasMethod_1);
    let _x = _nextRandom_2(_p0, _r);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _nextRandom_2(_at_2(_e, _x), _r);
        _x = _nextRandom_2(_at_2(_m, _x), _r);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _nextRandom_2(_p0, _r);
      }, []),
    );
  }, ["self", "r"]),
], [
  ["randomFunction"],
  ["self", "r", "t", "n"],
  "eyA6c2VsZiA6ciA6dCA6biB8CgkJc2VsZi5TdHJlYW0ocikudmFsdWVTZXJpZXNSYW5kb21GdW5jdGlvbih0LCBuKQoJfQ==",
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    return _valueSeriesRandomFunction_3(_Stream_2(_self, _r), _t, _n);
  }, ["self", "r", "t", "n"]),
], [
  ["viterbiDecoding"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBwMCA9IHNlbGYucDA7CgkJbGV0IG0gPSBzZWxmLm07CgkJbGV0IGUgPSBzZWxmLmU7CgkJbGV0IG8gPSBhTGlzdDsKCQlsZXQgdCA9IG8uc2l6ZTsKCQlsZXQgcyA9IHAwLnNpemU7CgkJbGV0IHAgPSBbdCwgc10uemVyb01hdHJpeDsKCQlsZXQgeiA9IFt0LCBzXS56ZXJvTWF0cml4OwoJCWxldCBhbnN3ZXIgPSBMaXN0KHQsIG5pbCk7CgkJMS50b0RvKHMpIHsgOmkgfAoJCQlwWzFdW2ldIDo9IHAwW2ldICogZVtpXVtvWzFdXQoJCX07CgkJMi50b0RvKHQpIHsgOmkgfAoJCQkxLnRvRG8ocykgeyA6aiB8CgkJCQkxLnRvRG8ocykgeyA6ayB8CgkJCQkJbGV0IHggPSBwW2kgLSAxXVtrXSAqIG1ba11bal0gKiBlW2pdW29baV1dOwoJCQkJCSh4ID4gcFtpXVtqXSkuaWZUcnVlIHsKCQkJCQkJcFtpXVtqXSA6PSB4OwoJCQkJCQl6W2ldW2pdIDo9IGsKCQkJCQl9CgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlclt0XSA6PSBwW3RdLmluZGV4T2YocFt0XS5tYXgpOwoJCSh0IC0gMSkuZG93blRvRG8oMSkgeyA6aSB8CgkJCWFuc3dlcltpXSA6PSB6W2kgKyAxXVthbnN3ZXJbaSArIDFdXQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _p0 = _p0_1(_self);
    let _m = _m_1(_self);
    let _e = _e_1(_self);
    let _o = _aList;
    let _t = _size_1(_o);
    let _s = _size_1(_p0);
    let _p = _zeroMatrix_1([_t, _s]);
    let _z = _zeroMatrix_1([_t, _s]);
    let _answer = _List_2(_t, null);
    _toDo_3(
      1n,
      _s,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _at_2(_p, 1n),
          _i,
          _asterisk_2(_at_2(_p0, _i), _at_2(_at_2(_e, _i), _at_2(_o, 1n))),
        );
      }, ["i"]),
    );
    _toDo_3(
      2n,
      _t,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _s,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _toDo_3(
              1n,
              _s,
              sl.annotateFunction(function (_k) {
                /* Statements */
                let _x = _asterisk_2(
                  _asterisk_2(
                    _at_2(_at_2(_p, _hyphenMinus_2(_i, 1n)), _k),
                    _at_2(_at_2(_m, _k), _j),
                  ),
                  _at_2(_at_2(_e, _j), _at_2(_o, _i)),
                );
                return _ifTrue_2(
                  _greaterThanSign_2(_x, _at_2(_at_2(_p, _i), _j)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _putInPlace_3(_at_2(_p, _i), _j, _x);
                    return _putInPlace_3(_at_2(_z, _i), _j, _k);
                  }, []),
                );
              }, ["k"]),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    _putInPlace_3(
      _answer,
      _t,
      _indexOf_2(_at_2(_p, _t), _max_1(_at_2(_p, _t))),
    );
    _downToDo_3(
      _hyphenMinus_2(_t, 1n),
      1n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _answer,
          _i,
          _at_2(
            _at_2(_z, _plusSign_2(_i, 1n)),
            _at_2(_answer, _plusSign_2(_i, 1n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["List"], "HiddenMarkovProcess", [[
  ["HiddenMarkovProcess"],
  ["p0", "m", "e"],
  "eyA6cDAgOm0gOmUgfAoJCXVuY2hlY2tlZEhpZGRlbk1hcmtvdlByb2Nlc3MocDAsIG0sIGUpCgl9",
  sl.annotateFunction(function (_p0, _m, _e) {
    /* Statements */
    return _uncheckedHiddenMarkovProcess_3(_p0, _m, _e);
  }, ["p0", "m", "e"]),
]]);
