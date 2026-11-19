sl.addTrait("@ArithmeticProgression", "ArithmeticProgression");

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _identity_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(identity/1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "arithmeticProgressionToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _identity_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(identity/1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "adaptToCollectionAndApply",
  ["self", "aCollection", "aBlock/2"],
  sl.annotateFunction(function (_self, _aCollection, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aCollection, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_aCollection, _List_1(_self));
  }, ["self", "aCollection", "aBlock/2"]),
  "{ :self :aCollection :aBlock/2 |\n\t\taBlock(aCollection, List(self))\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "adaptToNumberAndApply",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_aNumber, _each);
      }, ["each"]),
    );
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\tself.collect { :each |\n\t\t\taBlock(aNumber, each)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "approximateProduct",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _start_1(_self);
    let _d = _step_1(_self);
    let _n = _size_1(_self);
    return _if_3(
      _equalsSign_2(_d, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_gamma_1(_plusSign_2(_a, _n)), _gamma_1(_a));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidus_2(_a, _d);
        return _asterisk_2(
          _circumflexAccent_2(_d, _n),
          _solidus_2(_gamma_1(_plusSign_2(_m, _n)), _gamma_1(_m)),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.start;\n\t\tlet d = self.step;\n\t\tlet n = self.size;\n\t\t(d = 1L).if {\n\t\t\t(a + n).gamma / a.gamma\n\t\t} {\n\t\t\tlet m = a / d;\n\t\t\t(d ^ n) * ((m + n).gamma / m.gamma)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    let _integerIndex = _Integer_1(_index);
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _start_1(_self),
          _asterisk_2(_step_1(_self), _hyphenMinus_2(_integerIndex, 1n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\tlet integerIndex = Integer(index);\n\t\tself.includesIndex(index).if {\n\t\t\tself.start + (self.step * (integerIndex - 1L))\n\t\t} {\n\t\t\tifAbsent()\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _result = _List_2(_size_1(_self), null);
    let _index = 1n;
    _do_2(
      _self,
      sl.annotateFunction(function (_nextValue) {
        /* Statements */
        _putInPlace_3(_result, _index, _aBlock_1(_nextValue));
        return _index = _plusSign_2(_index, 1n);
      }, ["nextValue"]),
    );
    return _result;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet result = List(self.size, nil);\n\t\tlet index = 1L;\n\t\tself.do { :nextValue |\n\t\t\tresult[index] := aBlock(nextValue);\n\t\t\tindex := index + 1L\n\t\t};\n\t\tresult\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "copyFromTo",
  ["self", "startIndex", "endIndex"],
  sl.annotateFunction(function (_self, _startIndex, _endIndex) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_startIndex, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_endIndex, _size_1(_self));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_startIndex, _endIndex),
          sl.annotateFunction(function () {
            /* Statements */
            return _to_2(1n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _toBy_3(
              _at_2(_self, _startIndex),
              _at_2(_self, _endIndex),
              _step_1(_self),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "startIndex", "endIndex"]),
  "{ :self :startIndex :endIndex |\n\t\t(\n\t\t\tstartIndex = 1L & {\n\t\t\t\tendIndex = self.size\n\t\t\t}\n\t\t).if {\n\t\t\tself\n\t\t} {\n\t\t\t(startIndex > endIndex).if {\n\t\t\t\t1L.to(0L)\n\t\t\t} {\n\t\t\t\tself[startIndex].toBy(self[endIndex], self.step)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _nextValue = _start_1(_self);
    let _count = _size_1(_self);
    let _stepSize = _step_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_1(_nextValue);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _count = _hyphenMinus_2(_count, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_count, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(_end_1(_self));
      }, []),
    );
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet nextValue = self.start;\n\t\tlet count = self.size;\n\t\tlet stepSize = self.step;\n\t\t{\n\t\t\tcount > 1L\n\t\t}.whileTrue {\n\t\t\taBlock(nextValue);\n\t\t\tnextValue := nextValue + stepSize;\n\t\t\tcount := count - 1L\n\t\t};\n\t\t(count > 0L).ifTrue {\n\t\t\taBlock(self.end)\n\t\t};\n\t\tnil\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "emptyError",
  ["self", "methodName"],
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _error_3(_self, "@ArithmeticProgression>>emptyError", [_methodName]);
  }, ["self", "methodName"]),
  "{ :self :methodName |\n\t\tself.error('@ArithmeticProgression>>emptyError', [methodName])\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "end",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _start_1(_self),
      _asterisk_2(_hyphenMinus_2(_size_1(_self), 1n), _step_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.start + (self.size - 1L * self.step)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "increment",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _step_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.step\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "indexOf",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _i = _plusSign_2(
      _solidus_2(_hyphenMinus_2(_aNumber, _start_1(_self)), _step_1(_self)),
      1n,
    );
    return _if_3(
      _includesIndex_2(_self, _i),
      sl.annotateFunction(function () {
        /* Statements */
        return _i;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tlet i = (aNumber - self.start) / self.step + 1L;\n\t\tself.includesIndex(i).if {\n\t\t\ti\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isArithmeticProgression",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_step_1(_self), _aNumber);
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\taBlock(self.step, aNumber)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isArithmeticProgression",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.size = 0L\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isIntegerArithmeticSeries",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_start_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_step_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.start.isIntegerValuedNumber & {\n\t\t\tself.step.isIntegerValuedNumber\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isMatrix",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isNormal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEmpty_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_start_1(_self), _end_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEmpty.not & {\n\t\t\tself.start <= self.end\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isRegularlySpaced",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "isVector",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "last",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>last");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _end_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.emptyError('@ArithmeticProgression>>last')\n\t\t} {\n\t\t\tself.end\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "maximum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>max");
      }, []),
    );
    return _max_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.emptyError('@ArithmeticProgression>>max')\n\t\t};\n\t\tself.start.max(self.end)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "max",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>max");
      }, []),
    );
    return _max_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.emptyError('@ArithmeticProgression>>max')\n\t\t};\n\t\tself.start.max(self.end)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "minimum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>min");
      }, []),
    );
    return _min_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.emptyError('@ArithmeticProgression>>min')\n\t\t};\n\t\tmin(self.start, self.end)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "min",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifEmpty_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _emptyError_2(_self, "@ArithmeticProgression>>min");
      }, []),
    );
    return _min_2(_start_1(_self), _end_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.emptyError('@ArithmeticProgression>>min')\n\t\t};\n\t\tmin(self.start, self.end)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "reverseDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _nextValue = _end_1(_self);
    let _count = _size_1(_self);
    let _stepSize = _negate_1(_step_1(_self));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_1(_nextValue);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _count = _hyphenMinus_2(_count, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_count, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(_start_1(_self));
      }, []),
    );
    return null;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet nextValue = self.end;\n\t\tlet count = self.size;\n\t\tlet stepSize = self.step.negate;\n\t\t{\n\t\t\tcount > 1L\n\t\t}.whileTrue {\n\t\t\taBlock(nextValue);\n\t\t\tnextValue := nextValue + stepSize;\n\t\t\tcount := count - 1L\n\t\t};\n\t\t(count > 0L).ifTrue {\n\t\t\taBlock(self.start)\n\t\t};\n\t\tnil\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>size");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@ArithmeticProgression>>size')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "start",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>start");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@ArithmeticProgression>>start')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "step",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@ArithmeticProgression>>step");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@ArithmeticProgression>>step')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "sum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    let _z = _solidus_2(
      _asterisk_2(
        _k,
        _plusSign_2(
          _asterisk_2(_hyphenMinus_2(_k, 1n), _step_1(_self)),
          _asterisk_2(_start_1(_self), 2n),
        ),
      ),
      2n,
    );
    return _if_3(
      _isIntegerArithmeticSeries_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _z;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet k = self.size;\n\t\tlet z = k * ((k - 1L) * self.step + (self.start * 2L)) / 2L;\n\t\tself.isIntegerArithmeticSeries.if {\n\t\t\tInteger(z)\n\t\t} {\n\t\t\tz\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "uncheckedAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_step_1(_self), _hyphenMinus_2(_index, 1n)),
      _start_1(_self),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.step * (index - 1L) + self.start\n\t}",
);

sl.addMethodToExistingTrait(
  "@ArithmeticProgression",
  "ArithmeticProgression",
  "withIndexDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _nextValue = _start_1(_self);
    let _nextIndex = 1n;
    let _endIndex = _size_1(_self);
    let _stepSize = _step_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_nextIndex, _endIndex);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_2(_nextValue, _nextIndex);
        _nextValue = _plusSign_2(_nextValue, _stepSize);
        return _nextIndex = _plusSign_2(_nextIndex, 1n);
      }, []),
    );
    _aBlock_2(_end_1(_self), _endIndex);
    return null;
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet nextValue = self.start;\n\t\tlet nextIndex = 1L;\n\t\tlet endIndex = self.size;\n\t\tlet stepSize = self.step;\n\t\t{\n\t\t\tnextIndex < endIndex\n\t\t}.whileTrue {\n\t\t\taBlock(nextValue, nextIndex);\n\t\t\tnextValue := nextValue + stepSize;\n\t\t\tnextIndex := nextIndex + 1L\n\t\t};\n\t\taBlock(self.end, endIndex);\n\t\tnil\n\t}",
);
