sl.addType(
  false,
  "PlotSet",
  "PlotSet",
  ["@Object"],
  ["plotMatrix"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PlotSet",
);

sl.addMethodToExistingType(
  "PlotSet",
  "PlotSet",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _plotMatrix = _plotMatrix_1(_self);
    let _rowHeight = _rowHeight_1(_self);
    let _columnWidth = _rowHeight;
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_plotMatrix), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _joinSvg_1([
      _format_2(
        '<svg xmlns="http://www.w3.org/2000/svg" width="%" height="%">',
        [
          _asterisk_2(_n, _asterisk_2(_columnWidth, 1.25)),
          _asterisk_2(_m, _asterisk_2(_rowHeight, 1.25)),
        ],
      ),
      _table_3(
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          let _p = _at_2(_at_2(_plotMatrix, _i), _j);
          return _if_3(
            _isNotNil_1(_p),
            sl.annotateFunction(function () {
              /* Statements */
              let _d = _LineDrawing_1(_p);
              _heightInPlace_2(_d, _rowHeight);
              return [
                _format_2('<g transform="translate(%, %)">', [
                  _asterisk_2(
                    _hyphenMinus_2(_j, 1n),
                    _asterisk_2(_columnWidth, 1.25),
                  ),
                  _asterisk_2(
                    _hyphenMinus_2(_i, 1n),
                    _asterisk_2(_rowHeight, 1.25),
                  ),
                ]),
                _withoutTrailingBlanks_1(_svgString_1(_drawing_1(_d))),
                "</g>",
              ];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return "";
            }, []),
          );
        }, ["i", "j"]),
        _listRange_2(1n, _m),
        _listRange_2(1n, _n),
      ),
      "</svg>",
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet plotMatrix = self.plotMatrix;\n\t\tlet rowHeight = self.rowHeight;\n\t\tlet columnWidth = rowHeight;\n\t\tlet [m, n] = plotMatrix.shape;\n\t\t[\n\t\t\t'<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"%\" height=\"%\">'.format(\n\t\t\t\t[\n\t\t\t\t\tn * (columnWidth * 1.25),\n\t\t\t\t\tm * (rowHeight * 1.25)\n\t\t\t\t]\n\t\t\t),\n\t\t\t{ :i :j |\n\t\t\t\tlet p = plotMatrix[i][j];\n\t\t\t\tp.isNotNil.if {\n\t\t\t\t\tlet d = p.LineDrawing;\n\t\t\t\t\td.height!(rowHeight);\n\t\t\t\t\t[\n\t\t\t\t\t\t'<g transform=\"translate(%, %)\">'.format(\n\t\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\t(j - 1) * (columnWidth * 1.25),\n\t\t\t\t\t\t\t\t(i - 1) * (rowHeight * 1.25)\n\t\t\t\t\t\t\t]\n\t\t\t\t\t\t),\n\t\t\t\t\t\td.drawing.svgString.withoutTrailingBlanks,\n\t\t\t\t\t\t'</g>'\n\t\t\t\t\t]\n\t\t\t\t} {\n\t\t\t\t\t''\n\t\t\t\t}\n\t\t\t}.table([1 .. m], [1 .. n]),\n\t\t\t'</svg>'\n\t\t].joinSvg\n\t}",
);

sl.addMethodToExistingType(
  "PlotSet",
  "PlotSet",
  "rowHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_plotMatrix_1(_self)), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 100n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 45n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [m, n] = self.plotMatrix.shape;\n\t\t(n = 1).if {\n\t\t\t100\n\t\t} {\n\t\t\t45\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PlotSet",
  "PlotSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newPlotSet_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewPlotSet().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PlotSet",
  "PlotSet",
  ["self", "shape"],
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _PlotSet_1(_arrayReshape_3(_self, _shape, null));
  }, ["self", "shape"]),
  "{ :self :shape |\n\t\tPlotSet(\n\t\t\tself.arrayReshape(shape, nil)\n\t\t)\n\t}",
);
