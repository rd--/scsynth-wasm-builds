sl.addType(
  false,
  "TurtleGeometry",
  "TurtleGeometry",
  ["@Object", "@Equal", "@Store", "@Geometry"],
  ["instructionList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TurtleGeometry",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "TurtleGeometry",
);

sl.copyTraitMethodsToType(
  "@Store",
  "TurtleGeometry",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "TurtleGeometry",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "addInstructionInPlace",
  ["self", "opcode", "argument"],
  sl.annotateFunction(function (_self, _opcode, _argument) {
    /* Statements */
    _addInPlace_2(_instructionList_1(_self), [_opcode, _argument]);
    return _self;
  }, ["self", "opcode", "argument"]),
  "{ :self :opcode :argument |\n\t\tself.instructionList.add!([opcode, argument]);\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "arc",
  ["self", "distance", "degrees", "angle"],
  sl.annotateFunction(function (_self, _distance, _degrees, _angle) {
    /* Statements */
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_degrees, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _min_2(_degrees, 90n);
        _addInstructionInPlace_3(_self, "Arc", [_distance, _k, _angle]);
        return _degrees = _hyphenMinus_2(_degrees, _k);
      }, []),
    );
  }, ["self", "distance", "degrees", "angle"]),
  "{ :self :distance :degrees :angle |\n\t\t{ degrees > 0 }.whileTrue {\n\t\t\tlet k = degrees.min(90);\n\t\t\tself.addInstruction!('Arc', [distance, k, angle]);\n\t\t\tdegrees := degrees - k\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "arcLeft",
  ["self", "distance", "degrees"],
  sl.annotateFunction(function (_self, _distance, _degrees) {
    /* Statements */
    return _arc_4(_self, _distance, _degrees, -1n);
  }, ["self", "distance", "degrees"]),
  "{ :self :distance :degrees |\n\t\tself.arc(distance, degrees, -1)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "arcRight",
  ["self", "distance", "degrees"],
  sl.annotateFunction(function (_self, _distance, _degrees) {
    /* Statements */
    return _arc_4(_self, _distance, _degrees, 1n);
  }, ["self", "distance", "degrees"]),
  "{ :self :distance :degrees |\n\t\tself.arc(distance, degrees, 1)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "backward",
  ["self", "distance"],
  sl.annotateFunction(function (_self, _distance) {
    /* Statements */
    return _addInstructionInPlace_3(
      _self,
      "Move",
      _hyphenMinus_2(0n, _distance),
    );
  }, ["self", "distance"]),
  "{ :self :distance |\n\t\tself.addInstruction!('Move', 0 - distance)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_geometryCollection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.geometryCollection.drawing\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "embeddingDimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "forEach",
  ["self", "aCollection", "aBlock/2"],
  sl.annotateFunction(function (_self, _aCollection, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aCollection, _aBlock_2",
    ); /* Statements */
    _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_self, _each);
      }, ["each"]),
    );
    return _self;
  }, ["self", "aCollection", "aBlock/2"]),
  "{ :self :aCollection :aBlock/2 |\n\t\taCollection.do { :each |\n\t\t\taBlock(self, each)\n\t\t};\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "forward",
  ["self", "distance"],
  sl.annotateFunction(function (_self, _distance) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Move", _distance);
  }, ["self", "distance"]),
  "{ :self :distance |\n\t\tself.addInstruction!('Move', distance)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "geometryCollection",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _heading = 0n;
    let _penDown = true;
    let _position = [0n, 0n];
    _do_2(
      _instructionList_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_i, 2n);
        let _opcode = _at_2(__SplVar1, 1n);
        let _argument = _at_2(__SplVar1, 2n);
        return _caseOf_2(_opcode, [
          _hyphenMinusGreaterThanSign_2(
            "Arc",
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar2 = _assertIsOfSize_2(_argument, 3n);
              let _distance = _at_2(__SplVar2, 1n);
              let _degrees = _at_2(__SplVar2, 2n);
              let _angle = _at_2(__SplVar2, 3n);
              let _halfDegrees = _solidusSolidus_2(_degrees, 2n);
              let _initialPosition = _position;
              _timesRepeat_2(
                _halfDegrees,
                sl.annotateFunction(function () {
                  /* Statements */
                  _position = _plusSign_2(
                    _position,
                    _fromPolarCoordinates_1([_distance, _degree_1(_heading)]),
                  );
                  return _heading = _percentSign_2(
                    _plusSign_2(_heading, _angle),
                    360n,
                  );
                }, []),
              );
              let _middlePosition = _position;
              _timesRepeat_2(
                _hyphenMinus_2(_degrees, _halfDegrees),
                sl.annotateFunction(function () {
                  /* Statements */
                  _position = _plusSign_2(
                    _position,
                    _fromPolarCoordinates_1([_distance, _degree_1(_heading)]),
                  );
                  return _heading = _percentSign_2(
                    _plusSign_2(_heading, _angle),
                    360n,
                  );
                }, []),
              );
              return _ifTrue_2(
                _penDown,
                sl.annotateFunction(function () {
                  /* Statements */
                  return _addInPlace_2(
                    _answer,
                    _circularArcThrough_1([
                      _initialPosition,
                      _middlePosition,
                      _position,
                    ]),
                  );
                }, []),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Move",
            sl.annotateFunction(function () {
              /* Statements */
              let _distance = _argument;
              let _nextPosition = _plusSign_2(
                _position,
                _fromPolarCoordinates_1([_distance, _degree_1(_heading)]),
              );
              _ifTrue_2(
                _penDown,
                sl.annotateFunction(function () {
                  /* Statements */
                  return _addInPlace_2(
                    _answer,
                    _Line_1([_position, _nextPosition]),
                  );
                }, []),
              );
              return _position = _nextPosition;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Pen",
            sl.annotateFunction(function () {
              /* Statements */
              return _penDown = _argument;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "SetHeading",
            sl.annotateFunction(function () {
              /* Statements */
              return _heading = _argument;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Turn",
            sl.annotateFunction(function () {
              /* Statements */
              let _angle = _argument;
              return _heading = _percentSign_2(
                _plusSign_2(_heading, _angle),
                360n,
              );
            }, []),
          ),
        ]);
      }, ["i"]),
    );
    return _GeometryCollection_1(_answer);
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet heading = 0;\n\t\tlet penDown = true;\n\t\tlet position = [0 0];\n\t\tself.instructionList.do { :i |\n\t\t\tlet [opcode, argument] = i;\n\t\t\topcode.caseOf(\n\t\t\t\t[\n\t\t\t\t\t'Arc' -> {\n\t\t\t\t\t\tlet [distance, degrees, angle] = argument;\n\t\t\t\t\t\tlet halfDegrees = degrees // 2;\n\t\t\t\t\t\tlet initialPosition = position;\n\t\t\t\t\t\thalfDegrees.timesRepeat {\n\t\t\t\t\t\t\tposition := position + [distance, heading.degree].fromPolarCoordinates;\n\t\t\t\t\t\t\theading := (heading + angle) % 360\n\t\t\t\t\t\t};\n\t\t\t\t\t\tlet middlePosition = position;\n\t\t\t\t\t\t(degrees - halfDegrees).timesRepeat {\n\t\t\t\t\t\t\tposition := position + [distance, heading.degree].fromPolarCoordinates;\n\t\t\t\t\t\t\theading := (heading + angle) % 360\n\t\t\t\t\t\t};\n\t\t\t\t\t\tpenDown.ifTrue {\n\t\t\t\t\t\t\tanswer.add!(\n\t\t\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\t\tinitialPosition,\n\t\t\t\t\t\t\t\t\tmiddlePosition,\n\t\t\t\t\t\t\t\t\tposition\n\t\t\t\t\t\t\t\t].circularArcThrough\n\t\t\t\t\t\t\t)\n\t\t\t\t\t\t}\n\t\t\t\t\t},\n\t\t\t\t\t'Move' -> {\n\t\t\t\t\t\tlet distance = argument;\n\t\t\t\t\t\tlet nextPosition = position + [distance, heading.degree].fromPolarCoordinates;\n\t\t\t\t\t\tpenDown.ifTrue {\n\t\t\t\t\t\t\tanswer.add!(\n\t\t\t\t\t\t\t\tLine([position, nextPosition])\n\t\t\t\t\t\t\t)\n\t\t\t\t\t\t};\n\t\t\t\t\t\tposition := nextPosition\n\t\t\t\t\t},\n\t\t\t\t\t'Pen' -> {\n\t\t\t\t\t\tpenDown := argument\n\t\t\t\t\t},\n\t\t\t\t\t'SetHeading' -> {\n\t\t\t\t\t\theading := argument\n\t\t\t\t\t},\n\t\t\t\t\t'Turn' -> {\n\t\t\t\t\t\tlet angle = argument;\n\t\t\t\t\t\theading := (heading + angle) % 360\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t)\n\t\t};\n\t\tGeometryCollection(answer)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "left",
  ["self", "angle"],
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(
      _self,
      "Turn",
      _hyphenMinus_2(360n, _angle),
    );
  }, ["self", "angle"]),
  "{ :self :angle |\n\t\tself.addInstruction!('Turn', 360 - angle)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "penDown",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Pen", true);
  }, ["self"]),
  "{ :self |\n\t\tself.addInstruction!('Pen', true)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "penUp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Pen", false);
  }, ["self"]),
  "{ :self |\n\t\tself.addInstruction!('Pen', false)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "repeat",
  ["self", "count", "aBlock/1"],
  sl.annotateFunction(function (_self, _count, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _count, _aBlock_1",
    ); /* Statements */
    _timesRepeat_2(
      _count,
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(_self);
      }, []),
    );
    return _self;
  }, ["self", "count", "aBlock/1"]),
  "{ :self :count :aBlock/1 |\n\t\tcount.timesRepeat {\n\t\t\taBlock(self)\n\t\t};\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "right",
  ["self", "angle"],
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Turn", _angle);
  }, ["self", "angle"]),
  "{ :self :angle |\n\t\tself.addInstruction!('Turn', angle)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "setHeading",
  ["self", "angle"],
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "SetHeading", _angle);
  }, ["self", "angle"]),
  "{ :self :angle |\n\t\tself.addInstruction!('SetHeading', angle)\n\t}",
);

sl.addMethodToExistingType(
  "TurtleGeometry",
  "TurtleGeometry",
  "vector",
  ["self", "angle", "length"],
  sl.annotateFunction(function (_self, _angle, _length) {
    /* Statements */
    _setHeading_2(_self, _angle);
    return _forward_2(_self, _length);
  }, ["self", "angle", "length"]),
  "{ :self :angle :length |\n\t\tself.setHeading(angle);\n\t\tself.forward(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "TurtleGeometry",
  "TurtleGeometry",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(_newTurtleGeometry_0(), []);
  }, []),
  "{\n\t\tnewTurtleGeometry().initializeSlots([])\n\t}",
);
