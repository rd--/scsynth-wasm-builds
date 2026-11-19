/*  Requires: Benchmark SomRandom  */

sl.addType(
  false,
  "BounceBall",
  "BounceBenchmark",
  ["@Object"],
  ["x", "y", "xVel", "yVel"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BounceBall",
);

sl.addMethodToExistingType(
  "BounceBall",
  "BounceBenchmark",
  "bounce",
  ["self"],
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
  "{ :self |\n\t\tlet xLimit = 500;\n\t\tlet yLimit = 500;\n\t\tlet bounced = false;\n\t\tself.x := self.x + self.xVel;\n\t\tself.y := self.y + self.yVel;\n\t\t(self.x > xLimit).ifTrue {\n\t\t\tself.x := xLimit;\n\t\t\tself.xVel := 0 - self.xVel.abs;\n\t\t\tbounced := true\n\t\t};\n\t\t(self.x < 0).ifTrue {\n\t\t\tself.x := 0;\n\t\t\tself.xVel := self.xVel.abs;\n\t\t\tbounced := true\n\t\t};\n\t\t(self.y > yLimit).ifTrue {\n\t\t\tself.y := yLimit;\n\t\t\tself.yVel := 0 - self.yVel.abs;\n\t\t\tbounced := true\n\t\t};\n\t\t(self.y < 0).ifTrue {\n\t\t\tself.y := 0;\n\t\t\tself.yVel := self.yVel.abs;\n\t\t\tbounced := true\n\t\t};\n\t\tbounced\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SomRandom",
  "BounceBenchmark",
  "BounceBall",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_5(
      _newBounceBall_0(),
      _percentSign_2(_next_1(_self), 500n),
      _percentSign_2(_next_1(_self), 500n),
      _hyphenMinus_2(_percentSign_2(_next_1(_self), 300n), 150n),
      _hyphenMinus_2(_percentSign_2(_next_1(_self), 300n), 150n),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewBounceBall().initializeSlots(\n\t\t\tself.next % 500,\n\t\t\tself.next % 500,\n\t\t\t(self.next % 300) - 150,\n\t\t\t(self.next % 300) - 150\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "BounceBenchmark",
  "BounceBenchmark",
  [],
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
  "{\n\t\tBenchmark('Bounce', Map([100 -> 1331])) { :ballCount |\n\t\t\tlet random = SomRandom();\n\t\t\tlet bounces = 0;\n\t\t\tlet balls = { :i | BounceBall(random) }.array([ballCount]);\n\t\t\t1.toDo(50) { :i |\n\t\t\t\tballs.do { :ball |\n\t\t\t\t\tball.bounce.ifTrue {\n\t\t\t\t\t\tbounces := bounces + 1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tbounces\n\t\t}\n\t}",
);
