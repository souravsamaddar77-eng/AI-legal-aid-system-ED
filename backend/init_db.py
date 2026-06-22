"""
Initialize database tables and seed initial users (regular test user and admin user)
"""
import sys
import os

# Add current directory to path so app can be imported
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import engine, Base, SessionLocal
from app.core.security import get_password_hash
# Import models to register them on Base.metadata
from app.models.user import User
from app.models.document import Document
from app.models.chat import ChatSession, ChatMessage

def init_db():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully.")

    db = SessionLocal()
    try:
        # Check if test user exists
        test_user = db.query(User).filter(User.email == "test@example.com").first()
        if not test_user:
            print("Seeding test user...")
            hashed_pw = get_password_hash("testpassword123")
            test_user = User(
                email="test@example.com",
                username="testuser",
                hashed_password=hashed_pw,
                full_name="Test User",
                phone_number="1234567890",
                is_active=True,
                is_verified=True,
                role="user"
            )
            db.add(test_user)
            print("Test user seeded successfully (test@example.com / testpassword123).")
        else:
            print("Test user already exists.")

        # Check if admin user exists
        admin_user = db.query(User).filter(User.email == "admin@example.com").first()
        if not admin_user:
            print("Seeding admin user...")
            hashed_pw = get_password_hash("adminpassword123")
            admin_user = User(
                email="admin@example.com",
                username="admin",
                hashed_password=hashed_pw,
                full_name="System Administrator",
                phone_number="9876543210",
                is_active=True,
                is_verified=True,
                role="admin"
            )
            db.add(admin_user)
            print("Admin user seeded successfully (admin@example.com / adminpassword123).")
        else:
            print("Admin user already exists.")

        db.commit()
        print("Database initialization complete.")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
