/*  Requires: CrystalStructure  */

_declareMethodList_3(["CrystalStructure"], "CrystalStructureBrowser", [[
  ["asSvgElement"],
  ["self", "scale", "projection/1"],
  "eyA6c2VsZiA6c2NhbGUgOnByb2plY3Rpb24vMSB8CgkJc2VsZi5HcmFwaC5hc1N2Z0VsZW1lbnQoc2NhbGUsIHByb2plY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _scale, _projection_1) {
    sl.splArityCheck(
      _projection_1,
      1,
      "Function definition: _self, _scale, _projection_1",
    ); /* Statements */
    return _asSvgElement_3(_Graph_1(_self), _scale, _projection_1);
  }, ["self", "scale", "projection/1"]),
], [
  ["summary"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNvbnRhaW5lciA9ICdkaXYnLmNyZWF0ZUVsZW1lbnQ7CgkJbGV0IGRlc2NyaXB0aW9uID0gJ3AnLmNyZWF0ZUVsZW1lbnQ7CgkJbGV0IHByb2plY3Rpb25zQSA9ICdwJy5jcmVhdGVFbGVtZW50OwoJCWxldCBwcm9qZWN0aW9uc0IgPSAncCcuY3JlYXRlRWxlbWVudDsKCQlsZXQgc2NhbGVkRHJhd2luZyA9IHsgOnByb2plY3Rpb24gfAoJCQlzZWxmLmFzU3ZnRWxlbWVudCgxMiwgcHJvamVjdGlvbi51bmFyeUZ1bmN0aW9uKQoJCX07CgkJZGVzY3JpcHRpb24udGV4dENvbnRlbnQgOj0gc2VsZi5kZXNjcmlwdGlvbjsKCQlwcm9qZWN0aW9uc0EuYXBwZW5kQ2hpbGRyZW4oWwoJCQlzY2FsZWREcmF3aW5nIHsgOmVhY2ggfCBsZXQgW3gsIHksIHpdID0gZWFjaDsgW3ggeV0gfSwKCQkJc2NhbGVkRHJhd2luZyB7IDplYWNoIHwgbGV0IFt4LCB5LCB6XSA9IGVhY2g7IFt5IHpdIH0sCgkJCXNjYWxlZERyYXdpbmcgeyA6ZWFjaCB8IGxldCBbeCwgeSwgel0gPSBlYWNoOyBbeCB6XSB9CgkJXSk7CgkJcHJvamVjdGlvbnNCLmFwcGVuZENoaWxkcmVuKFsKCQkJc2NhbGVkRHJhd2luZygnQ2FiaW5ldE9ibGlxdWUnLm5hbWVkQXhvbm9tZXRyaWNQcm9qZWN0aW9uKDEvNi5waSkpLAoJCQlzY2FsZWREcmF3aW5nKCdJc29tZXRyaWMnLm5hbWVkQXhvbm9tZXRyaWNQcm9qZWN0aW9uKQoJCV0pOwoJCWNvbnRhaW5lci5hcHBlbmRDaGlsZHJlbihbCgkJCWRlc2NyaXB0aW9uLAoJCQlwcm9qZWN0aW9uc0EsCgkJCXByb2plY3Rpb25zQgoJCV0pOwoJCWNvbnRhaW5lcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _container = _createElement_1("div");
    let _description = _createElement_1("p");
    let _projectionsA = _createElement_1("p");
    let _projectionsB = _createElement_1("p");
    let _scaledDrawing_1 = sl.annotateFunction(function (_projection) {
      /* Statements */
      return _asSvgElement_3(_self, 12n, _unaryFunction_1(_projection));
    }, ["projection"]);
    sl.splArityCheck(_scaledDrawing_1, 1, "Initializer: _scaledDrawing_1");
    _textContentMutateInPlace_2(_description, _description_1(_self));
    _appendChildren_2(_projectionsA, [
      _scaledDrawing_1(sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 3n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        let _z = _at_2(__SplVar1, 3n);
        return [_x, _y];
      }, ["each"])),
      _scaledDrawing_1(sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 3n);
        let _x = _at_2(__SplVar2, 1n);
        let _y = _at_2(__SplVar2, 2n);
        let _z = _at_2(__SplVar2, 3n);
        return [_y, _z];
      }, ["each"])),
      _scaledDrawing_1(sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_each, 3n);
        let _x = _at_2(__SplVar3, 1n);
        let _y = _at_2(__SplVar3, 2n);
        let _z = _at_2(__SplVar3, 3n);
        return [_x, _z];
      }, ["each"])),
    ]);
    _appendChildren_2(_projectionsB, [
      _scaledDrawing_1(
        _namedAxonometricProjection_2(
          "CabinetOblique",
          _pi_1(_Fraction_2(1n, 6n)),
        ),
      ),
      _scaledDrawing_1(_namedAxonometricProjection_1("Isometric")),
    ]);
    _appendChildren_2(_container, [_description, _projectionsA, _projectionsB]);
    return _container;
  }, ["self"]),
]]);
_declareMethodList_3(["SmallKansas"], "CrystalStructureBrowser", [[
  ["CrystalStructureBrowser"],
  ["self", "structures"],
  "eyA6c2VsZiA6c3RydWN0dXJlcyB8CgkJc2VsZi5Db2x1bW5Ccm93c2VyKAoJCQknQ3J5c3RhbCBMYXR0aWNlIFN0cnVjdHVyZSBCcm93c2VyJywKCQkJJ3RleHQvaHRtbCcsCgkJCWZhbHNlLAoJCQlmYWxzZSwKCQkJWzFdLAoJCQluaWwsCgkJCW5pbAoJCSkgeyA6YnJvd3NlciA6cGF0aCB8CgkJCXBhdGguc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7CgkJCQkJc3RydWN0dXJlcy5rZXlzCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJbGV0IGNscyA9IHN0cnVjdHVyZXMuZGV0ZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLm5hbWUgPSBwYXRoWzFdCgkJCQkJfTsKCQkJCQljbHMuc3VtbWFyeS5vdXRlckh0bWwKCQkJCX0KCQkJXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _structures) {
    /* Statements */
    return _ColumnBrowser_9(
      _self,
      "Crystal Lattice Structure Browser",
      "text/html",
      false,
      false,
      [1n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _keys_1(_structures);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              let _cls = _detect_2(
                _structures,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _equalsSign_2(_name_1(_each), _at_2(_path, 1n));
                }, ["each"]),
              );
              return _outerHtml_1(_summary_1(_cls));
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "structures"]),
]]);
_declareType_6(
  "CrystalStructureBrowser",
  false,
  "CrystalStructureBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["CrystalStructureBrowser"], "CrystalStructureBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknTGVpdG5lckNyeXN0YWxTdHJ1Y3R1cmVDYXRhbG9ndWUnCgkJKS50aGVuIHsgOmxlaXRuZXJDYXRhbG9ndWUgfAoJCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJCXNtYWxsS2Fuc2FzLkNyeXN0YWxTdHJ1Y3R1cmVCcm93c2VyKGxlaXRuZXJDYXRhbG9ndWUpLAoJCQkJZXZlbnQKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "LeitnerCrystalStructureCatalogue"),
      sl.annotateFunction(function (_leitnerCatalogue) {
        /* Statements */
        return _addFrame_3(
          _smallKansas,
          _CrystalStructureBrowser_2(_smallKansas, _leitnerCatalogue),
          _event,
        );
      }, ["leitnerCatalogue"]),
    );
  }, ["self", "smallKansas", "event"]),
]]);
