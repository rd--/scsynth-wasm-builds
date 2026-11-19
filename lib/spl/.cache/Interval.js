/*  Requires: Float Fraction Integer List  */

sl.addType(
  false,
  "Interval",
  "Interval",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["min", "max"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Interval",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Interval",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Interval",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Interval",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Interval",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "absoluteValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_min_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_max_1(_self), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Interval_2(
              0n,
              _max_2(_negate_1(_min_1(_self)), _max_1(_self)),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.min >= 0).if {\n\t\t\tself\n\t\t} {\n\t\t\t(self.max <= 0).if {\n\t\t\t\tself.negate\n\t\t\t} {\n\t\t\t\tInterval(0, self.min.negate.max(self.max))\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "abs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_min_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_max_1(_self), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Interval_2(
              0n,
              _max_2(_negate_1(_min_1(_self)), _max_1(_self)),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.min >= 0).if {\n\t\t\tself\n\t\t} {\n\t\t\t(self.max <= 0).if {\n\t\t\t\tself.negate\n\t\t\t} {\n\t\t\t\tInterval(0, self.min.negate.max(self.max))\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "adaptToNumberAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Interval_2(_operand, _operand), _self);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(Interval(operand, operand), self)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "adaptToIntegerAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Interval_2(_operand, _operand), _self);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(Interval(operand, operand), self)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "atRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextRandomFloat_3(_system, _min_1(_self), _max_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.nextRandomFloat(self.min, self.max)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "between",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _min = _min_1(_self);
    let _max = _max_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _isBetween_3(_x, _min, _max);
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet min = self.min;\n\t\tlet max = self.max;\n\t\t{ :x |\n\t\t\tx.isBetween(min, max)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "center",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  }, ["self"]),
  "{ :self |\n\t\t(self.min + self.max) / 2\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "midpoint",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  }, ["self"]),
  "{ :self |\n\t\t(self.min + self.max) / 2\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "checkInterval",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _greaterThanSign_2(_min_1(_self), _max_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "checkInterval: min > max");
      }, []),
    );
    return _self;
  }, ["self"]),
  "{ :self |\n\t\t(self.min > self.max).ifTrue {\n\t\t\tself.error('checkInterval: min > max')\n\t\t};\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _literalPrintStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.literalPrintStringUsing(concisePrintString/1)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "discretize",
  ["self", "size", "aBlock/1"],
  sl.annotateFunction(function (_self, _size, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _size, _aBlock_1",
    ); /* Statements */
    return _collect_2(_discretize_2(_self, _size), _aBlock_1);
  }, ["self", "size", "aBlock/1"]),
  "{ :self :size :aBlock/1 |\n\t\tself.discretize(size).collect(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "discretize",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let _start = _min_1(_self);
    let _stop = _max_1(_self);
    let _step = _solidus_2(
      _hyphenMinus_2(_stop, _start),
      _hyphenMinus_2(_size, 1n),
    );
    return _FiniteRange_4(_start, _stop, _step, _size);
  }, ["self", "size"]),
  "{ :self :size |\n\t\tlet start = self.min;\n\t\tlet stop = self.max;\n\t\tlet step = (stop - start) / (size - 1L);\n\t\tFiniteRange(start, stop, step, size)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "divide",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _asterisk_2(_self, _reciprocal_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself * operand.reciprocal\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "solidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _asterisk_2(_self, _reciprocal_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself * operand.reciprocal\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "findDivisions",
  ["self", "dx", "n"],
  sl.annotateFunction(function (_self, _dx, _n) {
    /* Statements */
    let _step = _roundUp_2(
      _solidus_2(
        _hyphenMinus_2(_max_1(_self), _min_1(_self)),
        _plusSign_2(_n, 1n),
      ),
      _dx,
    );
    let _next = _roundDown_2(_min_1(_self), _dx);
    let _answer = [_next];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_next, _max_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _next = _plusSign_2(_next, _step);
        return _addInPlace_2(_answer, _next);
      }, []),
    );
    return _answer;
  }, ["self", "dx", "n"]),
  "{ :self :dx :n |\n\t\tlet step = ((self.max - self.min) / (n + 1L)).roundUp(dx);\n\t\tlet next = self.min.roundDown(dx);\n\t\tlet answer = [next];\n\t\t{\n\t\t\tnext < self.max\n\t\t}.whileTrue {\n\t\t\tnext := next + step;\n\t\t\tanswer.add!(next)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "findDivisions",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _min = _min_1(_self);
    let _max = _max_1(_self);
    let _range = _niceNumberAbove_1(_hyphenMinus_2(_max, _min));
    let _step = _niceNumberNear_1(_solidus_2(_range, _n));
    let _start = _asterisk_2(_floor_1(_solidus_2(_min, _step)), _step);
    let _end = _asterisk_2(_ceiling_1(_solidus_2(_max, _step)), _step);
    return _Range_3(_start, _end, _step);
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet min = self.min;\n\t\tlet max = self.max;\n\t\tlet range = (max - min).niceNumberAbove;\n\t\tlet step = (range / n).niceNumberNear;\n\t\tlet start = (min / step).floor * step;\n\t\tlet end = (max / step).ceiling * step;\n\t\tRange(start, end, step)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "includes",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isBetween_3(_operand, _min_1(_self), _max_1(_self));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isBetween(self.min, self.max)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "intersection",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isDisjoint_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("Interval>>intersection: disjoint Intervals");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Interval_2(
              _max_2(_min_1(_self), _min_1(_operand)),
              _min_2(_max_1(_self), _max_1(_operand)),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _intersection_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tself.isDisjoint(operand).if {\n\t\t\t\t'Interval>>intersection: disjoint Intervals'.error\n\t\t\t} {\n\t\t\t\tInterval(\n\t\t\t\t\tself.min.max(operand.min),\n\t\t\t\t\tself.max.min(operand.max)\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, intersection/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isBetween",
  ["self", "min", "max"],
  sl.annotateFunction(function (_self, _min, _max) {
    /* Statements */
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_min, _min_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_max_1(_self), _max);
      }, []),
    );
  }, ["self", "min", "max"]),
  "{ :self :min :max |\n\t\tmin <= self.min & {\n\t\t\tself.max <= max\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isCloseBy",
  ["self", "anInterval", "epsilon"],
  sl.annotateFunction(function (_self, _anInterval, _epsilon) {
    /* Statements */
    return _ampersand_2(
      _isCloseBy_3(_min_1(_self), _min_1(_anInterval), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _isCloseBy_3(_max_1(_self), _max_1(_anInterval), _epsilon);
      }, []),
    );
  }, ["self", "anInterval", "epsilon"]),
  "{ :self :anInterval :epsilon |\n\t\tself.min.isCloseBy(anInterval.min, epsilon) & {\n\t\t\tself.max.isCloseBy(anInterval.max, epsilon)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isDegenerate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_min_1(_self), _max_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.min = self.max\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isDisjoint",
  ["self", "anInterval"],
  sl.annotateFunction(function (_self, _anInterval) {
    /* Statements */
    return _verticalLine_2(
      _lessThanSign_2(_max_1(_self), _min_1(_anInterval)),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_max_1(_anInterval), _min_1(_self));
      }, []),
    );
  }, ["self", "anInterval"]),
  "{ :self :anInterval |\n\t\tself.max < anInterval.min | {\n\t\t\tanInterval.max < self.min\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isEqualBy",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aBlock_2(_min_1(_self), _min_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_2(_max_1(_self), _max_1(_operand));
          }, []),
        );
      }, []),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\toperand.isInterval & {\n\t\t\taBlock(self.min, operand.min) & {\n\t\t\t\taBlock(self.max, operand.max)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isIntersecting",
  ["self", "anInterval"],
  sl.annotateFunction(function (_self, _anInterval) {
    /* Statements */
    return _verticalLine_2(
      _greaterThanSign_2(_max_1(_self), _min_1(_anInterval)),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_max_1(_anInterval), _min_1(_self));
      }, []),
    );
  }, ["self", "anInterval"]),
  "{ :self :anInterval |\n\t\tself.max > anInterval.min | {\n\t\t\tanInterval.max > self.min\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "isLess",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLess_2(_max_1(_self), _min_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tisLess(self.max, operand.min)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "lessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLess_2(_max_1(_self), _min_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tisLess(self.max, operand.min)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "literalPrintStringUsing",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _format_2("(% -- %)", [
      _aBlock_1(_min_1(_self)),
      _aBlock_1(_max_1(_self)),
    ]);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t'(% -- %)'.format(\n\t\t\t[\n\t\t\t\taBlock(self.min),\n\t\t\t\taBlock(self.max)\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "lowerBound",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.min\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "infimum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.min\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "median",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  }, ["self"]),
  "{ :self |\n\t\t(self.min + self.max) / 2\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_plusSign_2(_min_1(_self), _max_1(_self)), 2n);
  }, ["self"]),
  "{ :self |\n\t\t(self.min + self.max) / 2\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "minimumMaximum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_min_1(_self), _max_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.min, self.max]\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "endPoints",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_min_1(_self), _max_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.min, self.max]\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "minMax",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_min_1(_self), _max_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.min, self.max]\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "negate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_zero_1(_self), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.zero - self\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "hyphenMinus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_zero_1(_self), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.zero - self\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "one",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _one = _one_1(_min_1(_self));
    return _Interval_2(_one, _one);
  }, ["self"]),
  "{ :self |\n\t\tlet one = self.min.one;\n\t\tInterval(one, one)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "plus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Interval_2(
          _plusSign_2(_min_1(_self), _min_1(_operand)),
          _plusSign_2(_max_1(_self), _max_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _plusSign_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tInterval(\n\t\t\t\tself.min + operand.min,\n\t\t\t\tself.max + operand.max\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, +)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "plusSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Interval_2(
          _plusSign_2(_min_1(_self), _min_1(_operand)),
          _plusSign_2(_max_1(_self), _max_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _plusSign_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tInterval(\n\t\t\t\tself.min + operand.min,\n\t\t\t\tself.max + operand.max\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, +)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _literalPrintStringUsing_2(_self, _printString_1);
  }, ["self"]),
  "{ :self |\n\t\tself.literalPrintStringUsing(printString/1)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "radius",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_abs_1(_hyphenMinus_2(_max_1(_self), _min_1(_self))), 2n);
  }, ["self"]),
  "{ :self |\n\t\t(self.max - self.min).abs / 2\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "square",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _asterisk_2(_self, _self);
    _ifTrue_2(
      _lessThanSign_2(_min_1(_answer), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _minMutateInPlace_2(_answer, 0n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self * self;\n\t\t(answer.min < 0).ifTrue {\n\t\t\tanswer.min := 0\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "subdivide",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _discretize_2(_self, _plusSign_2(_n, 1n));
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.discretize(n + 1)\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "subtract",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Interval_2(
          _hyphenMinus_2(_min_1(_self), _min_1(_operand)),
          _hyphenMinus_2(_max_1(_self), _max_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _hyphenMinus_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tInterval(\n\t\t\t\tself.min - operand.min,\n\t\t\t\tself.max - operand.max\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, -)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "hyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Interval_2(
          _hyphenMinus_2(_min_1(_self), _min_1(_operand)),
          _hyphenMinus_2(_max_1(_self), _max_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _hyphenMinus_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tInterval(\n\t\t\t\tself.min - operand.min,\n\t\t\t\tself.max - operand.max\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, -)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "times",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _products = _flatten_1(
          _binaryApply_3(
            _outer_1(_asterisk_2),
            [_min_1(_self), _max_1(_self)],
            [_min_1(_operand), _max_1(_operand)],
          ),
        );
        return _Interval_2(_min_1(_products), _max_1(_products));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _asterisk_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tlet products = ([self.min, self.max] *.outer [operand.min, operand.max]).flatten;\n\t\t\tInterval(products.min, products.max)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, *)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "asterisk",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _products = _flatten_1(
          _binaryApply_3(
            _outer_1(_asterisk_2),
            [_min_1(_self), _max_1(_self)],
            [_min_1(_operand), _max_1(_operand)],
          ),
        );
        return _Interval_2(_min_1(_products), _max_1(_products));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _asterisk_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tlet products = ([self.min, self.max] *.outer [operand.min, operand.max]).flatten;\n\t\t\tInterval(products.min, products.max)\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, *)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "union",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isDisjoint_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("Interval>>union: disjoint Intervals");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Interval_2(
              _min_2(_min_1(_self), _min_1(_operand)),
              _max_2(_max_1(_self), _max_1(_operand)),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntervalAndApply_3(_operand, _self, _union_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInterval.if {\n\t\t\tself.isDisjoint(operand).if {\n\t\t\t\t'Interval>>union: disjoint Intervals'.error\n\t\t\t} {\n\t\t\t\tInterval(\n\t\t\t\t\tself.min.min(operand.min),\n\t\t\t\t\tself.max.max(operand.max)\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\toperand.adaptToIntervalAndApply(self, union/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "upperBound",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.max\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "supremum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.max\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "width",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_max_1(_self), _min_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.max - self.min\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "range",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_max_1(_self), _min_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.max - self.min\n\t}",
);

sl.addMethodToExistingType(
  "Interval",
  "Interval",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _zero = _zero_1(_self);
    return _Interval_2(_zero, _zero);
  }, ["self"]),
  "{ :self |\n\t\tlet zero = self.zero;\n\t\tInterval(zero, zero)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "Interval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFloat_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFloat.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "hyphenMinusHyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFloat_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFloat.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "Interval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "hyphenMinusHyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "Interval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToIntegerAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "hyphenMinusHyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkInterval_1(_uncheckedInterval_2(_self, _operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _Interval_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedInterval(self, operand).checkInterval\n\t\t} {\n\t\t\toperand.adaptToIntegerAndApply(self, Interval/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "adaptToIntervalAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_operand, _Interval_2(_self, _self));
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(operand, Interval(self, self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "adaptToIntervalAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_operand, _Interval_2(_self, _self));
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(operand, Interval(self, self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "adaptToIntervalAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_operand, _Interval_2(_self, _self));
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(operand, Interval(self, self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "centeredInterval",
  ["center", "range"],
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _Interval_2(
      _hyphenMinus_2(_center, _range),
      _plusSign_2(_center, _range),
    );
  }, ["center", "range"]),
  "{ :center :range |\n\t\tInterval(center - range, center + range)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "centeredInterval",
  ["center", "range"],
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _Interval_2(
      _hyphenMinus_2(_center, _range),
      _plusSign_2(_center, _range),
    );
  }, ["center", "range"]),
  "{ :center :range |\n\t\tInterval(center - range, center + range)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "centeredInterval",
  ["center", "range"],
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _Interval_2(
      _hyphenMinus_2(_center, _range),
      _plusSign_2(_center, _range),
    );
  }, ["center", "range"]),
  "{ :center :range |\n\t\tInterval(center - range, center + range)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "numberToInterval",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Interval_2(_self, _self);
  }, ["self"]),
  "{ :self |\n\t\tInterval(self, self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "numberToInterval",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Interval_2(_self, _self);
  }, ["self"]),
  "{ :self |\n\t\tInterval(self, self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "numberToInterval",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Interval_2(_self, _self);
  }, ["self"]),
  "{ :self |\n\t\tInterval(self, self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Interval",
  "uncheckedInterval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _initializeSlots_3(_newInterval_0(), _self, _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tnewInterval().initializeSlots(self, operand)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Interval",
  "uncheckedInterval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _initializeSlots_3(_newInterval_0(), _self, _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tnewInterval().initializeSlots(self, operand)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Interval",
  "uncheckedInterval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _initializeSlots_3(_newInterval_0(), _self, _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tnewInterval().initializeSlots(self, operand)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Interval",
  "Interval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _Interval_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, Interval/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Interval",
  "centeredInterval",
  ["center", "range"],
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_range, _center, _centeredInterval_2);
  }, ["center", "range"]),
  "{ :center :range |\n\t\trange.adaptToCollectionAndApply(center, centeredInterval/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Interval",
  "intervalOrComplexInterval",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _operand,
      _self,
      _hyphenMinusHyphenMinus_2,
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, --)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Interval",
  "hyphenMinusHyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _operand,
      _self,
      _hyphenMinusHyphenMinus_2,
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, --)\n\t}",
);
