sl.addType(
  false,
  "TemporalData",
  "TemporalData",
  ["@Object", "@Equal"],
  ["valueList", "timeList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TemporalData",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "TemporalData",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "TimeSeries",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _valueList_1(_self);
    let _t = _timeList_1(_self);
    return _if_3(
      _equalsSign_2(_size_1(_t), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _TimeSeries_2(_at_2(_v, 1n), _at_2(_t, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _allEqual_1(_t),
          sl.annotateFunction(function () {
            /* Statements */
            return _TimeSeries_2(
              _transpose_1(_valueList_1(_self)),
              _anyOne_1(_timeList_1(_self)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "TimeSeries: non-uniform timeList");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet v = self.valueList;\n\t\tlet t = self.timeList;\n\t\t(t.size = 1).if {\n\t\t\tTimeSeries(v[1], t[1])\n\t\t} {\n\t\t\tt.allEqual.if {\n\t\t\t\tTimeSeries(\n\t\t\t\t\tself.valueList.transpose,\n\t\t\t\t\tself.timeList.anyOne\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tself.error('TimeSeries: non-uniform timeList')\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "dataPointCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_collect_2(_valueList_1(_self), _size_1));
  }, ["self"]),
  "{ :self |\n\t\tself.valueList.collect(size/1).sum\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "discretePlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discretePlot_1(_pathList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathList.discretePlot\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "isRegularlySampled",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_timeList_1(_self), _isRegularlySpaced_1);
  }, ["self"]),
  "{ :self |\n\t\tself.timeList.allSatisfy(isRegularlySpaced/1)\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "linePlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(_pathList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathList.linePlot\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "minimumTimeIncrement",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_timeList_1(_self), _minimumDifference_1);
  }, ["self"]),
  "{ :self |\n\t\tself.timeList.collect(minimumDifference/1)\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "pathCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_valueList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.valueList.size\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "pathList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withCollect_3(
      _timeList_1(_self),
      _valueList_1(_self),
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _transpose_1([_i, _j]);
      }, ["i", "j"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.timeList.withCollect(self.valueList) { :i :j |\n\t\t\t[i, j].transpose\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "resample",
  ["self", "t"],
  sl.annotateFunction(function (_self, _t) {
    /* Statements */
    let _k = _pathCount_1(_self);
    let _x = _timeList_1(_self);
    let _y = _valueList_1(_self);
    return _if_3(
      _equalsSign_2(_size_1(_t), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _TemporalData_2(
          _collect_2(
            _to_2(1n, _k),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _collect_2(
                _at_2(_t, _i),
                _linearInterpolator_2(_at_2(_x, _i), _at_2(_y, _i)),
              );
            }, ["i"]),
          ),
          _t,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "resample: size mismatch");
      }, []),
    );
  }, ["self", "t"]),
  "{ :self :t |\n\t\tlet k = self.pathCount;\n\t\tlet x = self.timeList;\n\t\tlet y = self.valueList;\n\t\t(t.size = k).if {\n\t\t\tTemporalData(\n\t\t\t\t1L.to(k).collect { :i |\n\t\t\t\t\tt[i].collect(\n\t\t\t\t\t\tlinearInterpolator(x[i], y[i])\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\tt\n\t\t\t)\n\t\t} {\n\t\t\tself.error('resample: size mismatch')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "scatterPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _scatterPlot_1(_pathList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathList.scatterPlot\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "stepPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stepPlot_1(_pathList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pathList.stepPlot\n\t}",
);

sl.addMethodToExistingType(
  "TemporalData",
  "TemporalData",
  "timelinePlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _timelinePlot_1(_timeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.timeList.timelinePlot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "TemporalData",
  "TemporalData",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _t = [];
    let _v = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_transpose_1(_each), 2n);
        let _i = _at_2(__SplVar1, 1n);
        let _j = _at_2(__SplVar1, 2n);
        _addInPlace_2(_t, _i);
        return _addInPlace_2(_v, _j);
      }, ["each"]),
    );
    return _TemporalData_2(_v, _t);
  }, ["self"]),
  "{ :self |\n\t\tlet t = [];\n\t\tlet v = [];\n\t\tself.do { :each |\n\t\t\tlet [i, j] = each.transpose;\n\t\t\tt.add!(i);\n\t\t\tv.add!(j)\n\t\t};\n\t\tTemporalData(v, t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "TemporalData",
  "TemporalData",
  ["v", "t"],
  sl.annotateFunction(function (_v, _t) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_v), _size_1(_t)),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_3(_newTemporalData_0(), _v, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_v, _t], "TemporalData: size mismatch");
      }, []),
    );
  }, ["v", "t"]),
  "{ :v :t |\n\t\t(v.size = t.size).if {\n\t\t\tnewTemporalData().initializeSlots(v, t)\n\t\t} {\n\t\t\t[v, t].error('TemporalData: size mismatch')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "TemporalData",
  "regularTemporalData",
  ["aBlock/1", "timeSpecificationList"],
  sl.annotateFunction(function (_aBlock_1, _timeSpecificationList) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _timeSpecificationList",
    ); /* Statements */
    return _TemporalData_1(
      _collect_2(
        _timeSpecificationList,
        sl.annotateFunction(function (_timeSpecification) {
          /* Statements */
          let __SplVar2 = _assertIsOfSize_2(_timeSpecification, 3n);
          let _tMin = _at_2(__SplVar2, 1n);
          let _tMax = _at_2(__SplVar2, 2n);
          let _tStep = _at_2(__SplVar2, 3n);
          let _timeList = _listThenTo_3(
            _tMin,
            _plusSign_2(_tMin, _tStep),
            _tMax,
          );
          return _transpose_1([_timeList, _aBlock_1(_timeList)]);
        }, ["timeSpecification"]),
      ),
    );
  }, ["aBlock/1", "timeSpecificationList"]),
  "{ :aBlock/1 :timeSpecificationList |\n\t\tTemporalData(\n\t\t\ttimeSpecificationList.collect { :timeSpecification |\n\t\t\t\tlet [tMin, tMax, tStep] = timeSpecification;\n\t\t\t\tlet timeList = [tMin, tMin + tStep .. tMax];\n\t\t\t\t[\n\t\t\t\t\ttimeList,\n\t\t\t\t\taBlock(timeList)\n\t\t\t\t].transpose\n\t\t\t}\n\t\t)\n\t}",
);
