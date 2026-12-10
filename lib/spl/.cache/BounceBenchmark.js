/*  Requires: Benchmark SomRandom  */

_declareType_6("BounceBall", false, "BounceBenchmark", ["@Object"], [
  "x",
  "y",
  "xVel",
  "yVel",
], "Integer");
_declareMethodList_3(["BounceBall"], "BounceBenchmark", [[
  ["bounce"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHhMaW1pdCA9IDUwMDsKCQlsZXQgeUxpbWl0ID0gNTAwOwoJCWxldCBib3VuY2VkID0gZmFsc2U7CgkJc2VsZi54IDo9IHNlbGYueCArIHNlbGYueFZlbDsKCQlzZWxmLnkgOj0gc2VsZi55ICsgc2VsZi55VmVsOwoJCShzZWxmLnggPiB4TGltaXQpLmlmVHJ1ZSB7CgkJCXNlbGYueCA6PSB4TGltaXQ7CgkJCXNlbGYueFZlbCA6PSAwIC0gc2VsZi54VmVsLmFiczsKCQkJYm91bmNlZCA6PSB0cnVlCgkJfTsKCQkoc2VsZi54IDwgMCkuaWZUcnVlIHsKCQkJc2VsZi54IDo9IDA7CgkJCXNlbGYueFZlbCA6PSBzZWxmLnhWZWwuYWJzOwoJCQlib3VuY2VkIDo9IHRydWUKCQl9OwoJCShzZWxmLnkgPiB5TGltaXQpLmlmVHJ1ZSB7CgkJCXNlbGYueSA6PSB5TGltaXQ7CgkJCXNlbGYueVZlbCA6PSAwIC0gc2VsZi55VmVsLmFiczsKCQkJYm91bmNlZCA6PSB0cnVlCgkJfTsKCQkoc2VsZi55IDwgMCkuaWZUcnVlIHsKCQkJc2VsZi55IDo9IDA7CgkJCXNlbGYueVZlbCA6PSBzZWxmLnlWZWwuYWJzOwoJCQlib3VuY2VkIDo9IHRydWUKCQl9OwoJCWJvdW5jZWQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _xLimit = 500n;
    let _yLimit = 500n;
    let _bounced = false;
    _xMutateInPlace_2(_self, _plusSign_2(_x_1(_self), _xVel_1(_self)));
    _yMutateInPlace_2(_self, _plusSign_2(_y_1(_self), _yVel_1(_self)));
    _ifTrue_2(
      _greaterThanSign_2(_x_1(_self), _xLimit),
      sl.annotateFunction(function () {
        /* Statements */
        _xMutateInPlace_2(_self, _xLimit);
        _xVelMutateInPlace_2(_self, _hyphenMinus_2(0n, _abs_1(_xVel_1(_self))));
        return _bounced = true;
      }, []),
    );
    _ifTrue_2(
      _lessThanSign_2(_x_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _xMutateInPlace_2(_self, 0n);
        _xVelMutateInPlace_2(_self, _abs_1(_xVel_1(_self)));
        return _bounced = true;
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_y_1(_self), _yLimit),
      sl.annotateFunction(function () {
        /* Statements */
        _yMutateInPlace_2(_self, _yLimit);
        _yVelMutateInPlace_2(_self, _hyphenMinus_2(0n, _abs_1(_yVel_1(_self))));
        return _bounced = true;
      }, []),
    );
    _ifTrue_2(
      _lessThanSign_2(_y_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _yMutateInPlace_2(_self, 0n);
        _yVelMutateInPlace_2(_self, _abs_1(_yVel_1(_self)));
        return _bounced = true;
      }, []),
    );
    return _bounced;
  }, ["self"]),
]]);
_declareMethodList_3(["SomRandom"], "BounceBenchmark", [[
  ["BounceBall"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQm91bmNlQmFsbCgKCQkJc2VsZi5uZXh0ICUgNTAwLAoJCQlzZWxmLm5leHQgJSA1MDAsCgkJCShzZWxmLm5leHQgJSAzMDApIC0gMTUwLAoJCQkoc2VsZi5uZXh0ICUgMzAwKSAtIDE1MAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedBounceBall_4(
      _percentSign_2(_next_1(_self), 500n),
      _percentSign_2(_next_1(_self), 500n),
      _hyphenMinus_2(_percentSign_2(_next_1(_self), 300n), 150n),
      _hyphenMinus_2(_percentSign_2(_next_1(_self), 300n), 150n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "BounceBenchmark", [[
  ["BounceBenchmark"],
  [],
  "ewoJCUJlbmNobWFyaygnQm91bmNlJywgTWFwKFsxMDAgLT4gMTMzMV0pKSB7IDpiYWxsQ291bnQgfAoJCQlsZXQgcmFuZG9tID0gU29tUmFuZG9tKCk7CgkJCWxldCBib3VuY2VzID0gMDsKCQkJbGV0IGJhbGxzID0geyA6aSB8IEJvdW5jZUJhbGwocmFuZG9tKSB9LmFycmF5KFtiYWxsQ291bnRdKTsKCQkJMS50b0RvKDUwKSB7IDppIHwKCQkJCWJhbGxzLmRvIHsgOmJhbGwgfAoJCQkJCWJhbGwuYm91bmNlLmlmVHJ1ZSB7CgkJCQkJCWJvdW5jZXMgOj0gYm91bmNlcyArIDEKCQkJCQl9CgkJCQl9CgkJCX07CgkJCWJvdW5jZXMKCQl9Cgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _Benchmark_3(
      "Bounce",
      _Map_1([_hyphenMinusGreaterThanSign_2(100n, 1331n)]),
      sl.annotateFunction(function (_ballCount) {
        /* Statements */
        let _random = _SomRandom_0();
        let _bounces = 0n;
        let _balls = _array_2(
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _BounceBall_1(_random);
          }, ["i"]),
          [_ballCount],
        );
        _toDo_3(
          1n,
          50n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _do_2(
              _balls,
              sl.annotateFunction(function (_ball) {
                /* Statements */
                return _ifTrue_2(
                  _bounce_1(_ball),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _bounces = _plusSign_2(_bounces, 1n);
                  }, []),
                );
              }, ["ball"]),
            );
          }, ["i"]),
        );
        return _bounces;
      }, ["ballCount"]),
    );
  }, []),
]]);
