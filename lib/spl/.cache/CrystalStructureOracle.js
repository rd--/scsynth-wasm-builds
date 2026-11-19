sl.addType(
  false,
  "CrystalStructureOracle",
  "CrystalStructureOracle",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "CrystalStructureOracle",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "CrystalStructureOracle",
);

sl.addMethodToExistingType(
  "CrystalStructureOracle",
  "CrystalStructureOracle",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "LeitnerCrystalStructureCatalogue"),
      sl.annotateFunction(function (_leitnerCatalogue) {
        /* Statements */
        let _cls = _atRandom_1(_leitnerCatalogue);
        let _prj_1 = _unaryBlock_1(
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
  "{ :self :smallKansas :event |\n\t\tsystem.requestLibraryItem(\n\t\t\t'LeitnerCrystalStructureCatalogue'\n\t\t).then { :leitnerCatalogue |\n\t\t\tlet cls = leitnerCatalogue.atRandom;\n\t\t\tlet prj/1 = 'CabinetOblique'.namedAxonometricProjection(1/6.pi).unaryBlock;\n\t\t\tsmallKansas.SvgViewer(\n\t\t\t\t'Cls - ' ++ cls.name,\n\t\t\t\tcls.asSvgElement(12) { :each |\n\t\t\t\t\tprj(each).first(2)\n\t\t\t\t},\n\t\t\t\tevent\n\t\t\t)\n\t\t}\n\t}",
);
