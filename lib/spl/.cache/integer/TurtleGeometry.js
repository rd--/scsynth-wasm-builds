_declareType_6(
  "TurtleGeometry",
  false,
  "TurtleGeometry",
  ["@Object", "@Equal", "@Store", "@Geometry"],
  ["instructionList"],
  "List",
);
_declareMethodList_3(["TurtleGeometry"], "TurtleGeometry", [[
  ["addInstructionInPlace"],
  ["self", "opcode", "argument"],
  "eyA6c2VsZiA6b3Bjb2RlIDphcmd1bWVudCB8CgkJc2VsZi5pbnN0cnVjdGlvbkxpc3QuYWRkIShbb3Bjb2RlLCBhcmd1bWVudF0pOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _opcode, _argument) {
    /* Statements */
    _addInPlace_2(_instructionList_1(_self), [_opcode, _argument]);
    return _self;
  }, ["self", "opcode", "argument"]),
], [
  ["arc"],
  ["self", "distance", "degrees", "angle"],
  "eyA6c2VsZiA6ZGlzdGFuY2UgOmRlZ3JlZXMgOmFuZ2xlIHwKCQl7IGRlZ3JlZXMgPiAwIH0ud2hpbGVUcnVlIHsKCQkJbGV0IGsgPSBkZWdyZWVzLm1pbig5MCk7CgkJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdBcmMnLCBbZGlzdGFuY2UsIGssIGFuZ2xlXSk7CgkJCWRlZ3JlZXMgOj0gZGVncmVlcyAtIGsKCQl9Cgl9",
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
], [
  ["arcLeft"],
  ["self", "distance", "degrees"],
  "eyA6c2VsZiA6ZGlzdGFuY2UgOmRlZ3JlZXMgfAoJCXNlbGYuYXJjKGRpc3RhbmNlLCBkZWdyZWVzLCAtMSkKCX0=",
  sl.annotateFunction(function (_self, _distance, _degrees) {
    /* Statements */
    return _arc_4(_self, _distance, _degrees, -1n);
  }, ["self", "distance", "degrees"]),
], [
  ["arcRight"],
  ["self", "distance", "degrees"],
  "eyA6c2VsZiA6ZGlzdGFuY2UgOmRlZ3JlZXMgfAoJCXNlbGYuYXJjKGRpc3RhbmNlLCBkZWdyZWVzLCAxKQoJfQ==",
  sl.annotateFunction(function (_self, _distance, _degrees) {
    /* Statements */
    return _arc_4(_self, _distance, _degrees, 1n);
  }, ["self", "distance", "degrees"]),
], [
  ["backward"],
  ["self", "distance"],
  "eyA6c2VsZiA6ZGlzdGFuY2UgfAoJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdNb3ZlJywgMCAtIGRpc3RhbmNlKQoJfQ==",
  sl.annotateFunction(function (_self, _distance) {
    /* Statements */
    return _addInstructionInPlace_3(
      _self,
      "Move",
      _hyphenMinus_2(0n, _distance),
    );
  }, ["self", "distance"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeUNvbGxlY3Rpb24uZHJhd2luZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_geometryCollection_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["forEach"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlhQ29sbGVjdGlvbi5kbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKHNlbGYsIGVhY2gpCgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    ); /* Statements */
    _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_self, _each);
      }, ["each"]),
    );
    return _self;
  }, ["self", "aCollection", "aFunction/2"]),
], [
  ["forward"],
  ["self", "distance"],
  "eyA6c2VsZiA6ZGlzdGFuY2UgfAoJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdNb3ZlJywgZGlzdGFuY2UpCgl9",
  sl.annotateFunction(function (_self, _distance) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Move", _distance);
  }, ["self", "distance"]),
], [
  ["geometryCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBoZWFkaW5nID0gMDsKCQlsZXQgcGVuRG93biA9IHRydWU7CgkJbGV0IHBvc2l0aW9uID0gWzAgMF07CgkJc2VsZi5pbnN0cnVjdGlvbkxpc3QuZG8geyA6aSB8CgkJCWxldCBbb3Bjb2RlLCBhcmd1bWVudF0gPSBpOwoJCQlvcGNvZGUuY2FzZU9mKAoJCQkJWwoJCQkJCSdBcmMnIC0+IHsKCQkJCQkJbGV0IFtkaXN0YW5jZSwgZGVncmVlcywgYW5nbGVdID0gYXJndW1lbnQ7CgkJCQkJCWxldCBoYWxmRGVncmVlcyA9IGRlZ3JlZXMgLy8gMjsKCQkJCQkJbGV0IGluaXRpYWxQb3NpdGlvbiA9IHBvc2l0aW9uOwoJCQkJCQloYWxmRGVncmVlcy50aW1lc1JlcGVhdCB7CgkJCQkJCQlwb3NpdGlvbiA6PSBwb3NpdGlvbiArIFtkaXN0YW5jZSwgaGVhZGluZy5kZWdyZWVdLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCQkJCQkJaGVhZGluZyA6PSAoaGVhZGluZyArIGFuZ2xlKSAlIDM2MAoJCQkJCQl9OwoJCQkJCQlsZXQgbWlkZGxlUG9zaXRpb24gPSBwb3NpdGlvbjsKCQkJCQkJKGRlZ3JlZXMgLSBoYWxmRGVncmVlcykudGltZXNSZXBlYXQgewoJCQkJCQkJcG9zaXRpb24gOj0gcG9zaXRpb24gKyBbZGlzdGFuY2UsIGhlYWRpbmcuZGVncmVlXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQkJCQkJCWhlYWRpbmcgOj0gKGhlYWRpbmcgKyBhbmdsZSkgJSAzNjAKCQkJCQkJfTsKCQkJCQkJcGVuRG93bi5pZlRydWUgewoJCQkJCQkJYW5zd2VyLmFkZCEoCgkJCQkJCQkJWwoJCQkJCQkJCQlpbml0aWFsUG9zaXRpb24sCgkJCQkJCQkJCW1pZGRsZVBvc2l0aW9uLAoJCQkJCQkJCQlwb3NpdGlvbgoJCQkJCQkJCV0uY2lyY3VsYXJBcmNUaHJvdWdoCgkJCQkJCQkpCgkJCQkJCX0KCQkJCQl9LAoJCQkJCSdNb3ZlJyAtPiB7CgkJCQkJCWxldCBkaXN0YW5jZSA9IGFyZ3VtZW50OwoJCQkJCQlsZXQgbmV4dFBvc2l0aW9uID0gcG9zaXRpb24gKyBbZGlzdGFuY2UsIGhlYWRpbmcuZGVncmVlXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQkJCQkJcGVuRG93bi5pZlRydWUgewoJCQkJCQkJYW5zd2VyLmFkZCEoCgkJCQkJCQkJTGluZShbcG9zaXRpb24sIG5leHRQb3NpdGlvbl0pCgkJCQkJCQkpCgkJCQkJCX07CgkJCQkJCXBvc2l0aW9uIDo9IG5leHRQb3NpdGlvbgoJCQkJCX0sCgkJCQkJJ1BlbicgLT4gewoJCQkJCQlwZW5Eb3duIDo9IGFyZ3VtZW50CgkJCQkJfSwKCQkJCQknU2V0SGVhZGluZycgLT4gewoJCQkJCQloZWFkaW5nIDo9IGFyZ3VtZW50CgkJCQkJfSwKCQkJCQknVHVybicgLT4gewoJCQkJCQlsZXQgYW5nbGUgPSBhcmd1bWVudDsKCQkJCQkJaGVhZGluZyA6PSAoaGVhZGluZyArIGFuZ2xlKSAlIDM2MAoJCQkJCX0KCQkJCV0KCQkJKQoJCX07CgkJR2VvbWV0cnlDb2xsZWN0aW9uKGFuc3dlcikKCX0=",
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
], [
  ["left"],
  ["self", "angle"],
  "eyA6c2VsZiA6YW5nbGUgfAoJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdUdXJuJywgMzYwIC0gYW5nbGUpCgl9",
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(
      _self,
      "Turn",
      _hyphenMinus_2(360n, _angle),
    );
  }, ["self", "angle"]),
], [
  ["penDown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hZGRJbnN0cnVjdGlvbiEoJ1BlbicsIHRydWUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Pen", true);
  }, ["self"]),
], [
  ["penUp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hZGRJbnN0cnVjdGlvbiEoJ1BlbicsIGZhbHNlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Pen", false);
  }, ["self"]),
], [
  ["repeat"],
  ["self", "count", "aFunction/1"],
  "eyA6c2VsZiA6Y291bnQgOmFGdW5jdGlvbi8xIHwKCQljb3VudC50aW1lc1JlcGVhdCB7CgkJCWFGdW5jdGlvbihzZWxmKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _count, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _count, _aFunction_1",
    ); /* Statements */
    _timesRepeat_2(
      _count,
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_self);
      }, []),
    );
    return _self;
  }, ["self", "count", "aFunction/1"]),
], [
  ["right"],
  ["self", "angle"],
  "eyA6c2VsZiA6YW5nbGUgfAoJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdUdXJuJywgYW5nbGUpCgl9",
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "Turn", _angle);
  }, ["self", "angle"]),
], [
  ["setHeading"],
  ["self", "angle"],
  "eyA6c2VsZiA6YW5nbGUgfAoJCXNlbGYuYWRkSW5zdHJ1Y3Rpb24hKCdTZXRIZWFkaW5nJywgYW5nbGUpCgl9",
  sl.annotateFunction(function (_self, _angle) {
    /* Statements */
    return _addInstructionInPlace_3(_self, "SetHeading", _angle);
  }, ["self", "angle"]),
], [
  ["vector"],
  ["self", "angle", "length"],
  "eyA6c2VsZiA6YW5nbGUgOmxlbmd0aCB8CgkJc2VsZi5zZXRIZWFkaW5nKGFuZ2xlKTsKCQlzZWxmLmZvcndhcmQobGVuZ3RoKQoJfQ==",
  sl.annotateFunction(function (_self, _angle, _length) {
    /* Statements */
    _setHeading_2(_self, _angle);
    return _forward_2(_self, _length);
  }, ["self", "angle", "length"]),
]]);
_declareMethodList_3(["Void"], "TurtleGeometry", [[
  ["TurtleGeometry"],
  [],
  "ewoJCXVuY2hlY2tlZFR1cnRsZUdlb21ldHJ5KFtdKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedTurtleGeometry_1([]);
  }, []),
]]);
