from flask import Flask
from .extensions import db, cors, migrate
from .routes.auth_routes import auth_bp
from .routes.resource_routes import resource_bp

def create_app():
    app = Flask(__name__)
    app.config.from_pyfile('config.py')
    
    db.init_app(app)
    cors.init_app(app)
    migrate.init_app(app, db)
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(resource_bp, url_prefix='/api')
    
    return app