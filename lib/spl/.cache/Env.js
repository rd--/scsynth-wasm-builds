sl.addType(
  true,
  "Env",
  "Env",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Env",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "circle",
  ["self", "timeFromLastToFirst", "curve"],
  sl.annotateFunction(function (_self, _timeFromLastToFirst, _curve) {
    /* Statements */
    let _first0Then1 = _latch_2(_dc_1(1n), _impulse_2(0n, 0n));
    _if_3(
      _isNil_1(_releaseNode_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        _levelsMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(_plusSignPlusSign_2([0n], _levels_1(_self)), [
            0n,
          ]),
        );
        _curvesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(
              [_curve],
              _wrapExtend_2(
                _List_1(_curves_1(_self)),
                _size_1(_times_1(_self)),
              ),
            ),
            ["lin"],
          ),
        );
        _timesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2([
              _asterisk_2(_first0Then1, _timeFromLastToFirst),
            ], _times_1(_self)),
            [Infinity],
          ),
        );
        return _releaseNodeMutateInPlace_2(
          _self,
          _hyphenMinus_2(_size_1(_levels_1(_self)), 2n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _levelsMutateInPlace_2(
          _self,
          _plusSignPlusSign_2([0n], _levels_1(_self)),
        );
        _curvesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            [_curve],
            _wrapExtend_2(_List_1(_curves_1(_self)), _size_1(_times_1(_self))),
          ),
        );
        _timesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            [_asterisk_2(_first0Then1, _timeFromLastToFirst)],
            _times_1(_self),
          ),
        );
        return _releaseNodeMutateInPlace_2(
          _self,
          _plusSign_2(_releaseNode_1(_self), 1n),
        );
      }, []),
    );
    _loopNodeMutateInPlace_2(_self, 0n);
    return _self;
  }, ["self", "timeFromLastToFirst", "curve"]),
  "{ :self :timeFromLastToFirst :curve |\n\t\tlet first0Then1 = latch(dc(1), impulse(0, 0));\n\t\tself.releaseNode.isNil.if {\n\t\t\tself.levels := [0] ++ self.levels ++ [0];\n\t\t\tself.curves := [curve] ++ self.curves.List.wrapExtend(self.times.size) ++ ['lin'];\n\t\t\tself.times  := [first0Then1 * timeFromLastToFirst] ++ self.times ++ [Infinity];\n\t\t\tself.releaseNode := self.levels.size - 2\n\t\t} {\n\t\t\tself.levels := [0] ++ self.levels;\n\t\t\tself.curves := [curve] ++ self.curves.List.wrapExtend(self.times.size);\n\t\t\tself.times  := [first0Then1 * timeFromLastToFirst] ++ self.times;\n\t\t\tself.releaseNode := self.releaseNode + 1\n\t\t};\n\t\tself.loopNode := 0;\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "coordinateList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.envCoord(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.envCoord(_self);>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "curves",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.curves;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.curves;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "curvesMutateInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.curves = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.curves = _anObject; return _anObject;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "envToEnvGen",
  ["self", "gate", "doneAction"],
  sl.annotateFunction(function (_self, _gate, _doneAction) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, _doneAction, _self);
  }, ["self", "gate", "doneAction"]),
  "{ :self :gate :doneAction |\n\t\tenvGen(gate, 1, 0, 1, doneAction, self)\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "asEnvGenWithDoneAction",
  ["self", "gate", "doneAction"],
  sl.annotateFunction(function (_self, _gate, _doneAction) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, _doneAction, _self);
  }, ["self", "gate", "doneAction"]),
  "{ :self :gate :doneAction |\n\t\tenvGen(gate, 1, 0, 1, doneAction, self)\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "envToEnvGen",
  ["self", "gate"],
  sl.annotateFunction(function (_self, _gate) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, 0n, _self);
  }, ["self", "gate"]),
  "{ :self :gate |\n\t\tenvGen(gate, 1, 0, 1, 0, self)\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "asEnvGen",
  ["self", "gate"],
  sl.annotateFunction(function (_self, _gate) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, 0n, _self);
  }, ["self", "gate"]),
  "{ :self :gate |\n\t\tenvGen(gate, 1, 0, 1, 0, self)\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "levels",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.levels;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.levels;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "levelsMutateInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.levels = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.levels = _anObject; return _anObject;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "loopNode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.loopNode;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.loopNode;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "loopNodeMutateInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.loopNode = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.loopNode = _anObject; return _anObject;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["levels", "times", "curves", "releaseNode", "loopNode", "offset"];
  }, ["self"]),
  "{ :self |\n\t\t['levels', 'times', 'curves', 'releaseNode', 'loopNode', 'offset']\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "releaseNode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.releaseNode;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.releaseNode;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "releaseNodeMutateInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.releaseNode = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.releaseNode = _anObject; return _anObject;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "times",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.times;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.times;>\n\t}",
);

sl.addMethodToExistingType(
  "Env",
  "Env",
  "timesMutateInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.times = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive: _self.times = _anObject; return _anObject;>\n\t}",
);
