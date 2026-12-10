_declareType_6(
  "CrystalStructureOracle",
  false,
  "CrystalStructureOracle",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["CrystalStructureOracle"], "CrystalStructureOracle", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknTGVpdG5lckNyeXN0YWxTdHJ1Y3R1cmVDYXRhbG9ndWUnCgkJKS50aGVuIHsgOmxlaXRuZXJDYXRhbG9ndWUgfAoJCQlsZXQgY2xzID0gbGVpdG5lckNhdGFsb2d1ZS5yYW5kb21FbGVtZW50OwoJCQlsZXQgcHJqLzEgPSAnQ2FiaW5ldE9ibGlxdWUnLm5hbWVkQXhvbm9tZXRyaWNQcm9qZWN0aW9uKDEvNi5waSkudW5hcnlGdW5jdGlvbjsKCQkJc21hbGxLYW5zYXMuU3ZnVmlld2VyKAoJCQkJJ0NscyAtICcgKysgY2xzLm5hbWUsCgkJCQljbHMuYXNTdmdFbGVtZW50KDEyKSB7IDplYWNoIHwKCQkJCQlwcmooZWFjaCkuZmlyc3QoMikKCQkJCX0sCgkJCQlldmVudAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "LeitnerCrystalStructureCatalogue"),
      sl.annotateFunction(function (_leitnerCatalogue) {
        /* Statements */
        let _cls = _randomElement_1(_leitnerCatalogue);
        let _prj_1 = _unaryFunction_1(
          _namedAxonometricProjection_2(
            "CabinetOblique",
            _pi_1(_Fraction_2(1n, 6n)),
          ),
        );
        sl.splArityCheck(_prj_1, 1, "Initializer: _prj_1");
        return _SvgViewer_4(
          _smallKansas,
          _plusSignPlusSign_2("Cls - ", _name_1(_cls)),
          _asSvgElement_3(
            _cls,
            12n,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _first_2(_prj_1(_each), 2n);
            }, ["each"]),
          ),
          _event,
        );
      }, ["leitnerCatalogue"]),
    );
  }, ["self", "smallKansas", "event"]),
]]);
