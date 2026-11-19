sl.addTrait("@Geometry", "Geometry");

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "LineDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LineDrawing_1([_self]);
  }, ["self"]),
  "{ :self |\n\t\tLineDrawing([self])\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "PerspectiveDrawing",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PerspectiveDrawing_2(
      [_self],
      _Record_1([["projection", _projection], ["height", 100n]]),
    );
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tPerspectiveDrawing(\n\t\t\t[self],\n\t\t\t(\n\t\t\t\tprojection: projection,\n\t\t\t\theight: 100\n\t\t\t)\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "PerspectiveDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_1([_self]);
  }, ["self"]),
  "{ :self |\n\t\tPerspectiveDrawing([self])\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "boundingBox");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('boundingBox')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _d = _embeddingDimension_1(_self);
    return _if_3(
      _equalsSign_2(_d, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _drawing_1(_LineDrawing_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _drawing_1(_PerspectiveDrawing_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet d = self.embeddingDimension;\n\t\t(d = 2).if {\n\t\t\tself.LineDrawing.drawing\n\t\t} {\n\t\t\tself.PerspectiveDrawing.drawing\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "embeddingDimension");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('embeddingDimension')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _typeResponsibility_2(_self, "svgFragment");
  }, ["self", "options"]),
  "{ :self :options |\n\t\tself.typeResponsibility('svgFragment')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Geometry",
  "Geometry",
  "svgFragmentText",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _fragment = _svgFragment_2(_self, _options);
    return _if_3(
      _isString_1(_fragment),
      sl.annotateFunction(function () {
        /* Statements */
        return _fragment;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringIntercalate_2(_flatten_1(_fragment), "\n");
      }, []),
    );
  }, ["self", "options"]),
  "{ :self :options |\n\t\tlet fragment = self.svgFragment(options);\n\t\tfragment.isString.if {\n\t\t\tfragment\n\t\t} {\n\t\t\tfragment.flatten.stringIntercalate('\\n')\n\t\t}\n\t}",
);

sl.addType(
  false,
  "AnnotatedGeometry",
  "Geometry",
  ["@Object", "@Geometry"],
  ["geometry", "annotation"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "AnnotatedGeometry",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "AnnotatedGeometry",
);

sl.addMethodToExistingType(
  "AnnotatedGeometry",
  "Geometry",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_geometry_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.geometry.boundingBox\n\t}",
);

sl.addMethodToExistingType(
  "AnnotatedGeometry",
  "Geometry",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _embeddingDimension_1(_geometry_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.geometry.embeddingDimension\n\t}",
);

sl.addMethodToExistingType(
  "AnnotatedGeometry",
  "Geometry",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _a = _annotation_1(_self);
    let _toColour_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isNil_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return "none";
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _rgbString_1(_x);
        }, []),
      );
    }, ["x"]);
    sl.splArityCheck(_toColour_1, 1, "Initializer: _toColour_1");
    let _stroke = _atIfPresentIfAbsent_4(
      _a,
      "strokeColour",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('stroke="%" ', [_toColour_1(_x)]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _strokeWidth = _atIfPresentIfAbsent_4(
      _a,
      "strokeWidth",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('stroke-width="%" ', [
          _if_3(
            _isNil_1(_x),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _x;
            }, []),
          ),
        ]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _fill = _atIfPresentIfAbsent_4(
      _a,
      "fillColour",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('fill="%" ', [_toColour_1(_x)]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _fragmentText = _svgFragmentText_2(_geometry_1(_self), _options);
    _ifTrue_2(
      _includes_2(_fragmentText, "\n"),
      sl.annotateFunction(function () {
        /* Statements */
        return _fragmentText = _plusSignPlusSign_2(
          _plusSignPlusSign_2("\n", _fragmentText),
          "\n",
        );
      }, []),
    );
    return _format_2("<g %%%>%</g>", [
      _stroke,
      _strokeWidth,
      _fill,
      _fragmentText,
    ]);
  }, ["self", "options"]),
  "{ :self :options |\n\t\tlet a = self.annotation;\n\t\tlet toColour = { :x |\n\t\t\tx.isNil.if {\n\t\t\t\t'none'\n\t\t\t} {\n\t\t\t\tx.rgbString\n\t\t\t}\n\t\t};\n\t\tlet stroke = a.atIfPresentIfAbsent('strokeColour') { :x |\n\t\t\t'stroke=\"%\" '.format([toColour(x)])\n\t\t} {\n\t\t\t''\n\t\t};\n\t\tlet strokeWidth = a.atIfPresentIfAbsent('strokeWidth') { :x |\n\t\t\t'stroke-width=\"%\" '.format([x.isNil.if { 0 } { x }])\n\t\t} {\n\t\t\t''\n\t\t};\n\t\tlet fill = a.atIfPresentIfAbsent('fillColour') { :x |\n\t\t\t'fill=\"%\" '.format([toColour(x)])\n\t\t} {\n\t\t\t''\n\t\t};\n\t\tlet fragmentText = self.geometry.svgFragmentText(options);\n\t\tfragmentText.includes('\\n').ifTrue {\n\t\t\tfragmentText := '\\n' ++ fragmentText ++ '\\n'\n\t\t};\n\t\t'<g %%%>%</g>'.format(\n\t\t\t[\n\t\t\t\tstroke,\n\t\t\t\tstrokeWidth,\n\t\t\t\tfill,\n\t\t\t\tfragmentText\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Geometry",
  "Geometry",
  "AnnotatedGeometry",
  ["self", "annotation"],
  sl.annotateFunction(function (_self, _annotation) {
    /* Statements */
    return _initializeSlots_3(_newAnnotatedGeometry_0(), _self, _annotation);
  }, ["self", "annotation"]),
  "{ :self :annotation |\n\t\tnewAnnotatedGeometry().initializeSlots(self, annotation)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Geometry",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_GeometryCollection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tGeometryCollection(self).drawing\n\t}",
);
