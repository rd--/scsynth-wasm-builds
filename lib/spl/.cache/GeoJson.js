_declareType_6("GeoJson", false, "GeoJson", ["@Object", "@Store"], [
  "jsonRecord",
], "Record");
_declareMethodList_3(["GeoJson"], "GeoJson", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5qc29uUmVjb3JkLmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_jsonRecord_1(_self));
  },
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0dlb21ldHJ5LmlmIHsKCQkJc2VsZi5maWVsZCgnY29vcmRpbmF0ZXMnKQoJCX0gewoJCQlzZWxmLmVycm9yKCdHZW9Kc29uPj5jb29yZGluYXRlczogbm90IGdlb21ldHJ5JykKCQl9Cgl9",
  function (_self) {
    return _if_3(_isGeometry_1(_self), function () {
      return _field_2(_self, "coordinates");
    }, function () {
      return _error_2(_self, "GeoJson>>coordinates: not geometry");
    });
  },
], [
  ["features"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlLmNhc2VPZigKCQkJWwoJCQkJJ0ZlYXR1cmUnIC0+IHsKCQkJCQlbc2VsZl0KCQkJCX0sCgkJCQknRmVhdHVyZUNvbGxlY3Rpb24nIC0+IHsKCQkJCQlzZWxmLmZpZWxkKCdmZWF0dXJlcycpLmNvbGxlY3QoR2VvSnNvbi8xKQoJCQkJfQoJCQldCgkJKSB7CgkJCVtdCgkJfQoJfQ==",
  function (_self) {
    return _caseOf_3(_type_1(_self), [
      _hyphenMinusGreaterThanSign_2("Feature", function () {
        return [_self];
      }),
      _hyphenMinusGreaterThanSign_2("FeatureCollection", function () {
        return _collect_2(_field_2(_self, "features"), _GeoJson_1);
      }),
    ], function () {
      return [];
    });
  },
], [
  ["field"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmpzb25SZWNvcmQuYXQoa2V5KQoJfQ==",
  function (_self, _key) {
    return _at_2(_jsonRecord_1(_self), _key);
  },
], [
  ["geometries"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0dlb21ldHJ5LmlmIHsKCQkJW3NlbGZdCgkJfSB7CgkJCXNlbGYuaXNHZW9tZXRyeUNvbGxlY3Rpb24uaWYgewoJCQkJc2VsZi5maWVsZCgnZ2VvbWV0cmllcycpLmNvbGxlY3QoR2VvSnNvbi8xKQoJCQl9IHsKCQkJCXNlbGYuZmVhdHVyZXMuY29sbGVjdChnZW9tZXRyeS8xKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isGeometry_1(_self), function () {
      return [_self];
    }, function () {
      return _if_3(_isGeometryCollection_1(_self), function () {
        return _collect_2(_field_2(_self, "geometries"), _GeoJson_1);
      }, function () {
        return _collect_2(_features_1(_self), _geometry_1);
      });
    });
  },
], [
  ["geometries"],
  ["self", "geometryType"],
  "eyA6c2VsZiA6Z2VvbWV0cnlUeXBlIHwKCQlzZWxmLmdlb21ldHJpZXMuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnR5cGUgPSBnZW9tZXRyeVR5cGUKCQl9Cgl9",
  function (_self, _geometryType) {
    return _select_2(_geometries_1(_self), function (_each) {
      return _equalsSign_2(_type_1(_each), _geometryType);
    });
  },
], [
  ["geometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ZlYXR1cmUuaWYgewoJCQlHZW9Kc29uKHNlbGYuZmllbGQoJ2dlb21ldHJ5JykpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0dlb0pzb24+Pmdlb21ldHJ5OiBub3QgRmVhdHVyZScpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isFeature_1(_self), function () {
      return _GeoJson_1(_field_2(_self, "geometry"));
    }, function () {
      return _error_2(_self, "GeoJson>>geometry: not Feature");
    });
  },
], [
  ["geometryValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBvbHlnb25WYWx1ZSA9IHsgOmMgfAoJCQkoYy5zaXplID0gMSkuaWYgewoJCQkJUG9seWdvbihjWzFdKQoJCQl9IHsKCQkJCVBvbHlnb25XaXRoSG9sZXMoY1sxXSwgYy5hbGxCdXRGaXJzdCkKCQkJfQoJCX07CgkJc2VsZi5nZW9tZXRyaWVzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBjID0gZWFjaC5jb29yZGluYXRlczsKCQkJZWFjaC50eXBlLmNhc2VPZigKCQkJCVsKCQkJCQknUG9pbnQnIC0+IHsKCQkJCQkJUG9pbnQoYykKCQkJCQl9LAoJCQkJCSdMaW5lU3RyaW5nJyAtPiB7CgkJCQkJCUxpbmUoYykKCQkJCQl9LAoJCQkJCSdQb2x5Z29uJyAtPiB7CgkJCQkJCXBvbHlnb25WYWx1ZShjKQoJCQkJCX0sCgkJCQkJJ011bHRpUG9pbnQnIC0+IHsKCQkJCQkJUG9pbnRDbG91ZChjKQoJCQkJCX0sCgkJCQkJJ011bHRpTGluZVN0cmluZycgLT4gewoJCQkJCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCQkJCQljLmNvbGxlY3QoTGluZS8xKQoJCQkJCQkpCgkJCQkJfSwKCQkJCQknTXVsdGlQb2x5Z29uJyAtPiB7CgkJCQkJCUdlb21ldHJ5Q29sbGVjdGlvbigKCQkJCQkJCWMuY29sbGVjdChwb2x5Z29uVmFsdWUvMSkKCQkJCQkJKQoJCQkJCX0KCQkJCV0KCQkJKQoJCX0KCX0=",
  function (_self) {
    let _polygonValue_1 = function (_c) {
      return _if_3(_equalsSign_2(_size_1(_c), 1n), function () {
        return _Polygon_1(_at_2(_c, 1n));
      }, function () {
        return _PolygonWithHoles_2(_at_2(_c, 1n), _allButFirst_1(_c));
      });
    };
    sl.splArityCheck(
      _polygonValue_1,
      1,
      "Initializer: _polygonValue_1",
    );
    return _collect_2(_geometries_1(_self), function (_each) {
      let _c = _coordinates_1(_each);
      return _caseOf_2(_type_1(_each), [
        _hyphenMinusGreaterThanSign_2("Point", function () {
          return _Point_1(_c);
        }),
        _hyphenMinusGreaterThanSign_2("LineString", function () {
          return _Line_1(_c);
        }),
        _hyphenMinusGreaterThanSign_2("Polygon", function () {
          return _polygonValue_1(_c);
        }),
        _hyphenMinusGreaterThanSign_2("MultiPoint", function () {
          return _PointCloud_1(_c);
        }),
        _hyphenMinusGreaterThanSign_2("MultiLineString", function () {
          return _GeometryCollection_1(_collect_2(_c, _Line_1));
        }),
        _hyphenMinusGreaterThanSign_2("MultiPolygon", function () {
          return _GeometryCollection_1(_collect_2(_c, _polygonValue_1));
        }),
      ]);
    });
  },
], [
  ["geometryValues"],
  ["self", "projectionName"],
  "eyA6c2VsZiA6cHJvamVjdGlvbk5hbWUgfAoJCWxldCBwcm9qZWN0aW9uRnVuY3Rpb24vMSA9IHByb2plY3Rpb25OYW1lLm5hbWVkQ2FydG9ncmFwaGljUHJvamVjdGlvbjsKCQlsZXQgZiA9IHsgOmVhY2ggfAoJCQlsZXQgW3BoaSwgbGFtYmRhXSA9IGVhY2guZGVncmVlc1RvUmFkaWFuczsKCQkJcHJvamVjdGlvbkZ1bmN0aW9uKAoJCQkJW2xhbWJkYSwgcGhpXQoJCQkpCgkJfTsKCQlzZWxmLmdlb21ldHJ5VmFsdWVzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gucHJvamVjdChmLzEpCgkJfQoJfQ==",
  function (_self, _projectionName) {
    let _projectionFunction_1 = _namedCartographicProjection_1(_projectionName);
    sl.splArityCheck(
      _projectionFunction_1,
      1,
      "Initializer: _projectionFunction_1",
    );
    let _f_1 = function (_each) {
      let __SplVar1 = _assertIsOfSize_2(_degreesToRadians_1(_each), 2n);
      let _phi = _at_2(__SplVar1, 1n);
      let _lambda = _at_2(__SplVar1, 2n);
      return _projectionFunction_1([_lambda, _phi]);
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _collect_2(_geometryValues_1(_self), function (_each) {
      return _project_2(_each, _f_1);
    });
  },
], [
  ["hasField"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmpzb25SZWNvcmQuaW5jbHVkZXNLZXkoa2V5KQoJfQ==",
  function (_self, _key) {
    return _includesKey_2(_jsonRecord_1(_self), _key);
  },
], [
  ["isFeature"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ0ZlYXR1cmUnICYgewoJCQlzZWxmLmpzb25SZWNvcmQuaW5jbHVkZXNLZXlzKFsnZ2VvbWV0cnknLCAncHJvcGVydGllcyddKQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_equalsSign_2(_type_1(_self), "Feature"), function () {
      return _includesKeys_2(_jsonRecord_1(_self), ["geometry", "properties"]);
    });
  },
], [
  ["isFeatureCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ0ZlYXR1cmVDb2xsZWN0aW9uJwoJfQ==",
  function (_self) {
    return _equalsSign_2(_type_1(_self), "FeatureCollection");
  },
], [
  ["isGeometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQknUG9pbnQnLCAnTXVsdGlQb2ludCcsCgkJCSdMaW5lU3RyaW5nJywgJ011bHRpTGluZVN0cmluZycsCgkJCSdQb2x5Z29uJywgJ011bHRpUG9seWdvbicKCQldLmluY2x1ZGVzKHNlbGYudHlwZSkKCX0=",
  function (_self) {
    return _includes_2([
      "Point",
      "MultiPoint",
      "LineString",
      "MultiLineString",
      "Polygon",
      "MultiPolygon",
    ], _type_1(_self));
  },
], [
  ["isGeometryCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ0dlb21ldHJ5Q29sbGVjdGlvbicKCX0=",
  function (_self) {
    return _equalsSign_2(_type_1(_self), "GeometryCollection");
  },
], [
  ["isPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ1BvbHlnb24nCgl9",
  function (_self) {
    return _equalsSign_2(_type_1(_self), "Polygon");
  },
], [
  ["isSimplyConnectedPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1BvbHlnb24gJiB7CgkJCXNlbGYuY29vcmRpbmF0ZXMuc2l6ZSA9IDEKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isPolygon_1(_self), function () {
      return _equalsSign_2(_size_1(_coordinates_1(_self)), 1n);
    });
  },
], [
  ["polygonList"],
  ["self", "projectionName"],
  "eyA6c2VsZiA6cHJvamVjdGlvbk5hbWUgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmdlb21ldHJ5VmFsdWVzKHByb2plY3Rpb25OYW1lKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmlzUG9seWdvbi5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfTsKCQkJZWFjaC5pc0dlb21ldHJ5Q29sbGVjdGlvbi5pZlRydWUgewoJCQkJYW5zd2VyLmFkZEFsbCEoZWFjaC5nZW9tZXRyeUxpc3Quc2VsZWN0KGlzUG9seWdvbi8xKSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _projectionName) {
    let _answer = [];
    _collect_2(_geometryValues_2(_self, _projectionName), function (_each) {
      _ifTrue_2(_isPolygon_1(_each), function () {
        return _addInPlace_2(_answer, _each);
      });
      return _ifTrue_2(_isGeometryCollection_1(_each), function () {
        return _addAllInPlace_2(
          _answer,
          _select_2(_geometryList_1(_each), _isPolygon_1),
        );
      });
    });
    return _answer;
  },
], [
  ["polygons"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyaWVzLnNlbGVjdChpc1BvbHlnb24vMSkKCX0=",
  function (_self) {
    return _select_2(_geometries_1(_self), _isPolygon_1);
  },
], [
  ["properties"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ZlYXR1cmUuaWYgewoJCQlzZWxmLmZpZWxkKCdwcm9wZXJ0aWVzJykKCQl9IHsKCQkJc2VsZi5lcnJvcignR2VvSnNvbj4+cHJvcGVydGllczogbm90IEZlYXR1cmUnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isFeature_1(_self), function () {
      return _field_2(_self, "properties");
    }, function () {
      return _error_2(_self, "GeoJson>>properties: not Feature");
    });
  },
], [
  ["property"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlsZXQgciA9IHNlbGYucHJvcGVydGllczsKCQlyLmlmTmlsIHsKCQkJc2VsZi5lcnJvcignR2VvSnNvbj4+cHJvcGVydHk6IG5pbCBwcm9wZXJ0aWVzJykKCQl9OwoJCXIuYXQoa2V5KQoJfQ==",
  function (_self, _key) {
    let _r = _properties_1(_self);
    _ifNil_2(_r, function () {
      return _error_2(_self, "GeoJson>>property: nil properties");
    });
    return _at_2(_r, _key);
  },
], [
  ["simplyConnectedPolygonCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaW1wbHlDb25uZWN0ZWRQb2x5Z29ucy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgW2NdID0gZWFjaC5jb29yZGluYXRlczsKCQkJYwoJCX0KCX0=",
  function (_self) {
    return _collect_2(_simplyConnectedPolygons_1(_self), function (_each) {
      let __SplVar2 = _assertIsOfSize_2(_coordinates_1(_each), 1n);
      let _c = _at_2(__SplVar2, 1n);
      return _c;
    });
  },
], [
  ["simplyConnectedPolygonCoordinates"],
  ["self", "projectionFunction/1"],
  "eyA6c2VsZiA6cHJvamVjdGlvbkZ1bmN0aW9uLzEgfAoJCXNlbGYuc2ltcGx5Q29ubmVjdGVkUG9seWdvbnMuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFtjXSA9IGVhY2guY29vcmRpbmF0ZXM7CgkJCWMuY29sbGVjdCB7IDplYWNoIHwKCQkJCWxldCBbcGhpLCBsYW1iZGFdID0gZWFjaC5kZWdyZWVzVG9SYWRpYW5zOwoJCQkJcHJvamVjdGlvbkZ1bmN0aW9uKAoJCQkJCVtsYW1iZGEsIHBoaV0KCQkJCSkKCQkJfQoJCX0KCX0=",
  function (_self, _projectionFunction_1) {
    sl.splArityCheck(
      _projectionFunction_1,
      1,
      "Function definition: _self, _projectionFunction_1",
    );

    return _collect_2(_simplyConnectedPolygons_1(_self), function (_each) {
      let __SplVar3 = _assertIsOfSize_2(_coordinates_1(_each), 1n);
      let _c = _at_2(__SplVar3, 1n);
      return _collect_2(_c, function (_each) {
        let __SplVar4 = _assertIsOfSize_2(_degreesToRadians_1(_each), 2n);
        let _phi = _at_2(__SplVar4, 1n);
        let _lambda = _at_2(__SplVar4, 2n);
        return _projectionFunction_1([_lambda, _phi]);
      });
    });
  },
], [
  ["simplyConnectedPolygons"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyaWVzLnNlbGVjdChpc1NpbXBseUNvbm5lY3RlZFBvbHlnb24vMSkKCX0=",
  function (_self) {
    return _select_2(_geometries_1(_self), _isSimplyConnectedPolygon_1);
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maWVsZCgndHlwZScpCgl9",
  function (_self) {
    return _field_2(_self, "type");
  },
]]);
_declareMethodList_3(["Record"], "GeoJson", [[
  ["GeoJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkR2VvSnNvbihzZWxmKQoJfQ==",
  function (_self) {
    return _uncheckedGeoJson_1(_self);
  },
]]);
